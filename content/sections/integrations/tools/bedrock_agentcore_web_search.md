---
title: "Amazon Bedrock AgentCore Web Search integration"
titleZh: "Amazon Bedrock AgentCore 网页搜索集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/bedrock_agentcore_web_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Amazon Bedrock AgentCore 网页搜索工具。"
integration:
  name: WebSearchToolkit
  pypi: langchain-aws
---

# Amazon Bedrock AgentCore 网页搜索集成


[Amazon Bedrock AgentCore Web Search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api.html) 让智能体可以从网上获取最新信息，每条结果都附带来源 URL。它使用已有的 AWS 凭据验证身份，无需单独的搜索 API 密钥。默认情况下，工具包直接调用 Web Search API，也可通过 [AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-target-connector-web-search-tool.html) 的目标执行搜索。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/tools) | 版本 |
|:------|:--------|:------------:|:---------------------------------------------------------------:|:--------:|
| [`WebSearchToolkit`](https://github.com/langchain-ai/langchain-aws/tree/main/libs/aws/langchain_aws/tools) | [`langchain-aws`](https://pypi.org/project/langchain-aws/) | ❌ | ❌ | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-aws?style=flat-square&label=%20) |

### 工具功能 {#tool-features}

| [返回制品](/oss/langchain/tools) | 原生异步 | 返回数据 | 价格 |
|:-----------------------------------------------:|:------------:|:-----------:|:-------:|
| ✅（设置 `return_sources=True`） | ✅ | 标题、URL、发布日期、摘录 | 按用量付费（AWS） |

### 可用工具 {#available-tools}

| 工具 | 说明 |
|:-----|:------------|
| `web_search` | 搜索网络并返回注明来源的结果 |

## 配置 {#setup}

此集成包含在 `langchain-aws` 软件包中，该包对 `bedrock-agentcore` SDK 进行了封装。

```bash pip
pip install -U langchain-aws bedrock-agentcore
```
```bash uv
uv add langchain-aws bedrock-agentcore
```

网页搜索要求 `langchain-aws` 1.7.9 或更高版本，以及 `bedrock-agentcore` 1.23.0 或更高版本。不经网关直接调用 Web Search API，则需要 `langchain-aws` 1.9.3 或更高版本，以及 `bedrock-agentcore` 1.26.0 或更高版本。较早版本的工具包必须使用网关。

请按上述方式显式安装 `bedrock-agentcore`。`langchain_aws.tools` 在 `try` / `except ImportError` 中导入网页搜索工具包。如果未安装 `bedrock-agentcore` 或其版本低于 1.23.0，导出会被跳过且不会抛出异常，`langchain_aws.tools` 中也不会有 `create_web_search_toolkit`。若导入失败，请先检查两个已安装软件包的版本。

### 可选：创建含网页搜索目标的网关 {#optional-create-a-gateway-with-a-web-search-target}

Web Search API 无需预先创建资源，除非希望通过 [AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-target-connectors.html) 目标搜索，否则可以跳过此步骤。只需配置一次，账户中的所有智能体都可以使用同一网关。

```python
from bedrock_agentcore.gateway.client import GatewayClient

client = GatewayClient(region_name="us-east-1")

gateway = client.create_gateway_and_wait(
    name="my-web-search-gateway",
    roleArn="arn:aws:iam::111122223333:role/MyGatewayExecutionRole",
    authorizerType="AWS_IAM",
    protocolType="MCP",
)

client.create_web_search_target(gateway_identifier=gateway["gatewayId"])
```

设置 `authorizerType="AWS_IAM"` 后，能否调用网关取决于调用者自身的 IAM 权限。`NONE` 会完全禁用入站授权，任何得知网关 URL 的人都能调用它，费用将计入你的账户。

目标的默认名称为 `amazon-web-search`。Gateway [为每个工具加上目标名称作为前缀](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-tool-naming.html)，因此该工具在网关中的名称为 `amazon-web-search___WebSearch`。工具包会自动找到它；只有手动查看网关的工具列表时才需要知道其名称。

Web Search API 可在 `us-east-1`、`us-east-2`、`us-west-2`、`eu-west-1`、`ap-northeast-1` 和 `ap-southeast-2` 使用。Web Search Tool 连接器另有一组支持的区域。最新列表见[服务文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api.html#web-search-api-regions)。

### 凭据 {#credentials}

使用 Web Search API 时，你自己的凭据需要具有对 `arn:aws:bedrock-agentcore:<region>:aws:tool/web-search.v1` 的 `bedrock-agentcore:InvokeWebSearch` 权限。完整配置请参阅 [AgentCore Web Search 入门](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api-get-started.html)。

通过网关调用时，两个不同的主体各需要一项权限。将二者混淆是最常见的配置错误：

- **你自己的凭据**需要对网关 ARN 的 `bedrock-agentcore:InvokeGateway` 权限。
- **网关的执行角色**需要对 `arn:aws:bedrock-agentcore:<region>:aws:tool/web-search.v1` 的 `bedrock-agentcore:InvokeWebSearch` 权限，还需有一条信任策略，允许 `bedrock-agentcore.amazonaws.com` 担任该角色。除此之外无需其他权限。

如果该信任策略用 `aws:SourceArn` 将范围限制到单个区域，必须使用网关所在区域。创建网关时即使区域不一致也能通过，直到首次搜索才会报错 `Failed to obtain execution role credentials`。

还可以选择配置 LangSmith，以获得更好的可观测性：

```python
import os

os.environ["LANGSMITH_API_KEY"] = "your-api-key"
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

搜索无需事先建立会话，所以此工厂函数是**同步**的，与同一软件包中的浏览器和代码解释器工厂函数不同。

```python
from langchain_aws.tools import create_web_search_toolkit

toolkit, tools = create_web_search_toolkit(region="us-east-1")
```

如果不传入网关参数，工具包会调用 Web Search API。要改为通过网关搜索，请传入相应参数：

```python
toolkit, tools = create_web_search_toolkit(
    region="us-east-1",
    gateway_id="my-web-search-gateway-abc123",
)
```

可以用 `gateway_id` 或 `gateway_arn` 指定网关；若已知 MCP URL，也可用 `gateway_endpoint`。`gateway_arn` 本身包含区域。使用 `gateway_id` 时，请通过 `region` 指定网关所在区域，否则默认为 `us-east-1`。

传入 `target_name` 可在首次搜索时省去一次查找工具的往返请求。如果为目标指定了非默认名称，请使用该参数：

```python
toolkit, tools = create_web_search_toolkit(
    gateway_arn="arn:aws:bedrock-agentcore:us-east-1:111122223333:gateway/my-gw-abc123",
    target_name="amazon-web-search",
)
```

## 调用 {#invocation}

### 直接使用工具 {#direct-tool-usage}

```python
search = tools[0]

results = search.invoke({"query": "boto3 latest release changelog", "max_results": 5})
print(results)
```

结果以带编号的文本块返回，每条命中结果单独成块，包含标题、URL、发布日期（如果索引提供了该日期）和摘录：

```text
1. Releases · boto/boto3
   URL: https://github.com/boto/boto3/releases
   Published: 2023-12-16T00:00:00Z
   Additional navigation options Code Issues Pull requests ...
```

通过网关使用时，发布日期采用连接器自身的格式，例如 `12:31PM, Friday, July 24 2026, PDT`。

### 在智能体中使用 {#use-within-an-agent}

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_aws.tools import create_web_search_toolkit

toolkit, tools = create_web_search_toolkit(region="us-east-1")

llm = init_chat_model(
    "us.anthropic.claude-sonnet-5-5",
    model_provider="bedrock_converse",
)

try:
    agent = create_agent(model=llm, tools=tools)
    result = agent.invoke(
        {"messages": [{"role": "user", "content": "What changed in the most recent boto3 release?"}]}
    )
    print(result["messages"][-1].content)
finally:
    toolkit.close()
```

工具描述会要求模型引用它使用的 URL。引用来源是该连接器的使用条件，因此自定义提示词时请保留这条指令。

## 筛选结果 {#filtering-results}

模型可以按域名和发布日期缩小搜索范围。二者都是工具的参数，因此问题需要时模型可以自行设置：

```python
# Only official documentation
search.invoke({
    "query": "S3 multipart upload limits",
    "include_domains": ["docs.aws.amazon.com"],
})

# Only recent pages
search.invoke({
    "query": "python release schedule",
    "published_after": "2026-01-01T00:00:00Z",
})
```

根域名也会匹配其子域名。请传入不带其他信息的域名。域名若包含协议、路径或通配符，例如 `https://github.com`、`github.com/boto/boto3` 或 `*.github.com`，Web Search API 会拒绝整个请求。日期范围包含两个边界。

`include_domains` 只能缩小搜索范围，不能扩大。如果创建网关目标时设置了允许列表，将取两份列表的交集；完全不重叠时不会返回结果。

要让智能体无法放宽限制，请在工具包上设置策略，见下一节。在使用网关时，也可为目标设置域名策略。这些列表由服务端应用，智能体看不到：

```python
client.create_web_search_target(
    gateway_identifier=gateway["gatewayId"],
    include_domains=["docs.aws.amazon.com", "boto3.amazonaws.com"],
)
```

## 模型无法更改的规则 {#rules-the-model-cannot-change}

工具包上的规则对两种路径的每次搜索均有效。模型发起的调用只能缩小范围，不能扩大范围：

```python
toolkit, tools = create_web_search_toolkit(
    region="us-east-1",
    exclude_domains=["example.com"],
    published_after="2026-10-01T00:00:00Z",
    model_filters=False,
    max_searches=4,
    return_sources=True,
)
```

- `include_domains`、`exclude_domains`、`published_after` 和 `published_before` 对每次搜索都生效。模型的排除列表会并入工具包的排除列表，包含列表则与工具包的包含列表取交集。只有模型的日期边界更严格时才会采用。
- 设置 `model_filters=False` 让模型获得仅包含搜索查询的参数架构。
- `max_searches` 限制单个工具包的搜索次数。达到上限后，工具会返回 `Search limit of 4 reached. Answer with what you have.`
- 设置 `return_sources=True` 时，结果作为工具制品返回，即由字典组成的列表，每项包含 `title`、`url`、`published_date`、`published_at` 和 `text`。

## 错误处理 {#error-handling}

搜索失败会引发 `ToolException`，因此 `Runnable.with_retry()` 等重试封装会把它视为一次失败，而不是返回了错误消息的成功调用。

如果希望让模型读取错误消息并自行修正查询，可以为各个工具单独启用该行为：

```python
for tool in tools:
    tool.handle_tool_error = True
```

## 释放客户端 {#releasing-the-client}

工具包持有一个客户端，可用 `close()` 释放。工具包也可用作上下文管理器：

```python
toolkit, tools = create_web_search_toolkit(region="us-east-1", gateway_id="my-gw-abc123")

with toolkit:
    agent = create_agent(model=llm, tools=tools)
    ...
```

---

## API 参考 {#api-reference}

有关全部功能和配置的详细说明，请参阅：

- [langchain-aws API 参考](https://reference.langchain.com/python/langchain-aws)
- [AgentCore Web Search API 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api.html)
- [AgentCore Web Search 工具文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-target-connector-web-search-tool.html)
- [AgentCore Gateway 工具命名](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-tool-naming.html)
