---
title: "ScaleDown middleware integration"
titleZh: "ScaleDown 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/scaledown"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ScaleDown 中间件。"
integration:
  name: ScaleDown middleware
  pypi: langchain-scaledown
  available: Conversation summarization, context and tool result compression, and structured extraction
  source: "[`scaledown-team/langchain-scaledown`](https://github.com/scaledown-team/langchain-scaledown/tree/main/libs/scaledown)"
---

# ScaleDown 中间件集成

[ScaleDown](https://scaledown.ai) 受约束解码模型的中间件集成。每个 ScaleDown 受约束解码模型都只针对一项具体任务训练，因此在压缩历史记录、读取冗长工具结果等高频环节，比再次调用通用模型更快、成本更低。智能体仍用自己的模型进行规划和生成。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

所有 ScaleDown 中间件都采用故障放行机制。如果无法访问 ScaleDown、额度耗尽或请求被拒绝，智能体会跳过该中间件正常运行，并记录警告。

| 中间件 | 说明 |
|------------|-------------|
| [对话摘要](#summarization) | 上下文填满后，用摘要替换较早的消息 |
| [上下文压缩](#context-compression) | 根据用户当前的问题压缩较长的系统提示词 |
| [工具结果压缩](#tool-result-compression) | 让模型只请求工具输出中相关的部分 |
| [信息提取](#extraction) | 从用户的消息中提取结构化字段并写入智能体状态 |

## 设置 {#setup}

要使用 ScaleDown 中间件，请创建 ScaleDown 账户，从 [ScaleDown 控制台](https://scaledown.ai/dashboard)获取 API 密钥，再安装 `langchain-scaledown` 软件包。新账户包含 5000 万免费令牌额度。

### 凭据 {#credentials}

```python Set API key
import getpass
import os

if "SCALEDOWN_API_KEY" not in os.environ:
    os.environ["SCALEDOWN_API_KEY"] = getpass.getpass("Enter your ScaleDown API key: ")
```

每个中间件都会读取 `SCALEDOWN_API_KEY`。若要切换 API 主机，请设置 `SCALEDOWN_BASE_URL`。若要让多个中间件共用连接，请创建 `ScaledownClient`，通过各自的 `client=` 参数传入。

还可以选择设置 LangSmith 来获得可观测性和追踪功能（记录模型运行的每一步，以便调试和改进）。要启用自动追踪，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python Enable tracing
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

ScaleDown 中间件位于 `langchain-scaledown` 包中：

```bash pip
pip install -U langchain-scaledown
```
```bash uv
uv add langchain-scaledown
```

## 对话摘要 {#summarization}

长时间运行的智能体会耗尽上下文窗口。如果每次历史记录填满都另行调用通用模型来总结，会增加成本和延迟。`ScaledownSummarizer` 改用 ScaleDown 生成摘要，并通过 `summarizer` 参数接入内置的 [`SummarizationMiddleware`](/oss/langchain/middleware/built-in#summarization)。该内置中间件仍负责决定何时生成摘要以及保留哪些近期消息。

默认摘要的结构与 LangChain 摘要提示词相同：会话意图、摘要、产出物和后续步骤。

> [!NOTE]
>
> ScaleDown 将摘要输出限制在 200 个令牌，因此超出这个数值的 `max_tokens` 会被 API 限制为 200。


```python Summarizer with SummarizationMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import SummarizationMiddleware
from langchain_scaledown import ScaledownSummarizer

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[read_file, write_file, run_tests],
    middleware=[
        SummarizationMiddleware(
            model="claude-sonnet-4-6",  # Used for its context window and token counting
            trigger=("fraction", 0.8),
            keep=("fraction", 0.1),
            trim_tokens_to_summarize=None,  # Send all older history to ScaleDown
            summarizer=ScaledownSummarizer(),  # [!code highlight]
        ),
    ],
)
```

`ScaledownSummarizationMiddleware` 是实现相同配置的快捷方式，但有一点不同：如果 ScaleDown 调用失败，它会保留原样的历史记录，并正常调用模型。

```python ScaledownSummarizationMiddleware
from langchain.agents import create_agent
from langchain_scaledown import ScaledownSummarizationMiddleware

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[read_file, write_file, run_tests],
    middleware=[
        ScaledownSummarizationMiddleware(  # [!code highlight]
            "claude-sonnet-4-6",
            trigger=("fraction", 0.8),
            keep=("fraction", 0.1),
        ),
    ],
)
```

Deep Agents 的摘要中间件接受相同的 `summarizer` 参数，还会把从上下文移出的历史记录保存到文件，以便智能体之后读取。


<details>
<summary>配置选项</summary>


**`instructions`**（类型：`string | None`）

添加到 ScaleDown 基础摘要指令之后的规则。默认为会话意图、摘要、产出物和后续步骤四部分。传入 `None` 则只使用 ScaleDown 的默认行为。


**`max_tokens`**（类型：`number`；默认值：`2048`）

生成摘要的最大长度。API 会按自身的输出上限限制该值。


**`client`**（类型：`ScaledownClient`）

已配置的客户端。如果省略，则会根据 `api_key`、`base_url` 或环境变量创建一个。



</details>


## 上下文压缩 {#context-compression}

`ScaledownCompressionMiddleware` 在每次模型调用前，根据用户最新的问题压缩较长的系统提示词。系统消息是要压缩的上下文，最新的用户消息是决定保留哪些内容的查询。用户消息和会话历史记录原样传递。

适合在大量内容中寻找少数相关事实的场景，例如检索增强生成（RAG）。不建议用于短提示词或创作类任务，因为压缩可能丢掉模型所需的指令、语气或细节。在 Deep Agents 中，系统消息也包含运行框架自身的指令，这些指令也会受压缩影响。

```python Context compression
from langchain.agents import create_agent
from langchain_scaledown import ScaledownCompressionMiddleware

agent = create_agent(
    model="claude-sonnet-4-6",
    system_prompt=f"Answer using these documents:\n\n{retrieved_docs}",
    middleware=[ScaledownCompressionMiddleware(min_context_chars=2000)],  # [!code highlight]
)
```

如果系统消息短于 `min_context_chars`、没有用户消息，或 ScaleDown 调用失败，请求会原样继续。


<details>
<summary>配置选项</summary>


**`min_context_chars`**（类型：`number`；默认值：`2000`）

只压缩长度超过该值的上下文。


**`rate`**（类型：`string | number`；默认值：`auto`）

传给 ScaleDown 的压缩率。


**`context_extractor`**（类型：`Callable`）

接收模型请求并返回 `(context, prompt)` 元组的函数。返回 `None` 则跳过压缩。压缩后的上下文始终替换系统消息。默认以系统消息作为 context，最后一条用户消息作为 prompt。



</details>


## 工具结果压缩 {#tool-result-compression}

向客服智能体询问欧盟订单退款政策时，它可能把商店的整个政策页面读入上下文。之后的每一步都会再次为这些令牌付费。`ScaledownToolCompressionMiddleware` 会为工具添加一个可选的 `compression_query` 参数。模型只需要结果的一部分时，可传入 `compression_query`，例如 `"refund policy for EU orders"`（欧盟订单退款政策）。中间件会在工具运行前移除此参数，再把输出压缩为相关部分交给模型。

```python Tool result compression
from langchain.agents import create_agent
from langchain_scaledown import ScaledownToolCompressionMiddleware

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[search_docs, fetch_url],
    middleware=[ScaledownToolCompressionMiddleware(tools=["fetch_url"])],  # [!code highlight]
)
```

工具本身不变，因此它适用于任意工具，包括 MCP 工具。压缩结果以一条说明开头，提示模型如果需要完整输出，可以不带 `compression_query` 再调用一次工具：

```text Compression note
[Compressed by ScaleDown for "refund policy for EU orders": 18,402 -> 3,110 chars. Call this tool again without `compression_query` for the full output.]
```

如果模型省略 `compression_query`、输出短于 `min_result_chars`、结果为错误或含非文本内容，或 ScaleDown 调用失败，结果会原样传递。


<details>
<summary>配置选项</summary>


**`tools`**（类型：`list`）

要添加该参数的工具或工具名称。默认包括智能体拥有的所有工具。


**`param_name`**（类型：`string`；默认值：`compression_query`）

新增参数的名称。如果目标工具已使用此名称的参数，则抛出 `ValueError`。


**`param_description`**（类型：`string`）

向模型展示的新增参数说明。


**`min_result_chars`**（类型：`number`；默认值：`4000`）

只压缩长度超过该值的工具输出。


**`rate`**（类型：`string | number`；默认值：`auto`）

传给 ScaleDown 的压缩率。



</details>


## 信息提取 {#extraction}

智能体通常要先从用户处获得几项信息才能继续，例如订单号、错误提示或电子邮件地址。`ScaledownExtractionMiddleware` 使用 ScaleDown 提取这些信息，无需每轮都询问智能体模型。每次运行中，它会在首次调用模型之前将用户的消息和你配置的模式发送给 ScaleDown，并将结果保存在智能体状态的 `scaledown_extraction` 下。工具可在运行期间读取此记录，`agent.invoke()` 的最终输出也会包含它。

只使用用户消息，不使用智能体自己的回复，因此每个提取到的值都来自用户说过的内容。请用通俗语言描述各字段：

```python Extraction
from langchain.agents import create_agent
from langchain.tools import ToolRuntime, tool
from langchain_scaledown import ScaledownExtractionMiddleware

ticket = ScaledownExtractionMiddleware(
    entities={
        "order_id": "Order number the customer mentions",
        "error_message": "Exact error message or code the customer saw",
        "steps_tried": "What the customer says they already tried",
        "customer_email": "Customer's email address",
    },
    context_chars=0,  # Skip evidence snippets to keep state small
)


@tool
def file_ticket(runtime: ToolRuntime) -> str:
    """File a support ticket with the details gathered so far."""
    fields = runtime.state.get("scaledown_extraction", {}).get("fields", {})
    return crm.create_ticket(**fields)  # Your ticketing system


agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[file_ticket],
    middleware=[ticket],  # [!code highlight]
)
```

每个字段在记录中对应一项，未找到的字段为 `None`：

```python Extraction result
result["scaledown_extraction"]["fields"]
# {
#   "order_id": "A-1042",
#   "error_message": "ERR_PAYMENT_DECLINED",
#   "steps_tried": "tried a different card",
#   "customer_email": None,
# }
```

使用[检查点后端](/oss/langgraph/persistence)时，每轮都会根据整段对话重新提取，因此记录会随着用户提供更多细节而逐渐补全。提取到的值来自用户文本。如果设置 `inject_into_prompt=True` 让模型读取这些字段，相关文本就会被加入系统提示词，因此只应对允许这样使用的字段开启。


<details>
<summary>配置选项</summary>


**`entities`**（类型：`dict`；必填）

待提取字段的模式。每个键对应一条描述字符串、含 `description`、`threshold` 和 `top_n` 的对象，或一个嵌套模式。


**`instruction`**（类型：`string`）

应用于所有字段的全局指令。


**`threshold`**（类型：`number`）

全局置信度阈值。缺省时使用 API 的默认值。


**`top_n`**（类型：`number`）

每个字段最多返回的结果数。默认返回全部匹配项。


**`context_chars`**（类型：`number`）

每项匹配结果所附带的前后文字符数。设为 `0` 可控制智能体状态的大小。


**`text_builder`**（类型：`Callable`）

根据会话消息构建待提取文本的函数。默认只使用用户消息文本。


**`inject_into_prompt`**（类型：`boolean`；默认值：`False`）

在每次调用模型时把提取到的字段附加到系统消息。



</details>


## API 参考 {#api-reference}

有关所有 ScaleDown 类的源码和完整参数文档，请参阅 [`langchain-scaledown` 仓库](https://github.com/scaledown-team/langchain-scaledown/tree/main/libs/scaledown)。
