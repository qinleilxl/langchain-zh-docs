---
title: langsmith
kind: package
qualifiedName: langsmith
descriptionZh: LangSmith Python SDK 的安装、链路追踪和评估指南，以及自动生成的 REST 客户端用法。
source: https://reference.langchain.com/python/langsmith
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-python/tree/15dd2a789f976bbbafd803b26d0f25c08b5ed527
licenseSource: https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE
version: 0.14.17
status: translated
---

# langsmith

<span id="section-description"></span>

> [!NOTE]
> 本页翻译官方 Python 包入口的安装、指南和示例。末尾索引精选常用入口；未收录中文详情的符号链接至官方英文参考。

## LangSmith 客户端 SDK {#langsmith-client-sdk}

[![发布说明](https://img.shields.io/github/release/langchain-ai/langsmith-python?logo=python)](https://github.com/langchain-ai/langsmith-python/releases) [![Python 下载量](https://img.shields.io/pypi/dm/langsmith)](https://pypi.org/project/langsmith/)

此软件包提供与 [LangSmith 平台](https://smith.langchain.com/)交互的 Python 客户端。

安装并启用追踪：

```bash
pip install -U langsmith
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY=ls_...
```

然后记录链路：

```python
import openai
from langsmith.wrappers import wrap_openai
from langsmith import traceable

# Auto-trace LLM calls in-context
client = wrap_openai(openai.Client())

@traceable  # Auto-trace this function
def pipeline(user_input: str):
    result = client.chat.completions.create(messages=[{"role": "user", "content": user_input}], model="gpt-5.4")
    return result.choices[0].message.content

pipeline("Hello, world!")
```

在 LangSmith 界面中，`pipeline` 内部的所有 LLM 调用都嵌套在同一条追踪链路中。

LangSmith 帮助你和团队开发、评估语言模型及智能体。它兼容任何 LLM 应用。

> **示例集：**欲了解如何更充分地使用 LangSmith，可查看 [Langsmith Cookbook](https://github.com/langchain-ai/langsmith-cookbook/tree/main) 仓库中的教程。

典型工作流程如下：

1. 注册 LangSmith 账号。
2. 在调试和制作原型时记录链路。
3. 运行基准评估，并利用收集的数据持续改进。

下文逐一介绍这些步骤。

### 1. 连接 LangSmith {#1-connect-to-langsmith}

可使用 GitHub 或 Discord 账号注册 [LangSmith](https://smith.langchain.com/)，也可以用邮箱地址和密码注册。用邮箱注册时，请先验证邮箱再登录。

然后从页面右上角菜单打开[设置页](https://smith.langchain.com/settings)，创建你的 API 密钥。

> [!NOTE] 请妥善保存 API 密钥，之后不会再次显示。

### 2. 记录追踪链路 {#2-log-traces}

可以通过 LangSmith SDK 直接记录链路，也可以在 LangChain 应用中记录。

#### 在 LangChain 中记录链路 {#logging-traces-with-langchain}

LangSmith 与 LangChain 的 Python 库集成，可记录 LLM 应用的追踪链路。

1. **从设置页复制环境变量，并添加到应用中。**

设置以下环境变量即可启用追踪，也可以手动指定 `LangChainTracer`。

```python
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_ENDPOINT"] = "https://api.smith.langchain.com"
# os.environ["LANGSMITH_ENDPOINT"] = "https://eu.api.smith.langchain.com" # If signed up in the EU region
os.environ["LANGSMITH_API_KEY"] = "<YOUR-LANGSMITH-API-KEY>"
# os.environ["LANGSMITH_PROJECT"] = "My Project Name" # Optional: "default" is used if not set
# os.environ["LANGSMITH_WORKSPACE_ID"] = "<YOUR-WORKSPACE-ID>" # Required for org-scoped API keys
```

> **提示：**项目由多条追踪链路组成。所有运行都会记录到某个项目中。不指定项目时，使用 `default`。

2. **在 LangChain 中运行智能体、链或语言模型**

正确设置环境变量后，应用会自动连接 LangSmith 平台。

```python
from langchain_core.runnables import chain

@chain
def add_val(x: dict) -> dict:
    return {"val": x["val"] + 1}

add_val({"val": 1})
```

#### 在 LangChain 之外记录链路 {#logging-traces-outside-langchain}

不依赖任何 LangChain 代码，你也可以使用 LangSmith 开发平台。

1. **从设置页复制环境变量，并添加到应用中。**

```python
import os

os.environ["LANGSMITH_ENDPOINT"] = "https://api.smith.langchain.com"
os.environ["LANGSMITH_API_KEY"] = "<YOUR-LANGSMITH-API-KEY>"
# os.environ["LANGSMITH_PROJECT"] = "My Project Name" # Optional: "default" is used if not set
```

2. **记录链路**

用 SDK 记录链路最简单的方法是使用 `@traceable` 装饰器。示例如下。

```python
from datetime import datetime
from typing import List, Optional, Tuple

import openai
from langsmith import traceable
from langsmith.wrappers import wrap_openai

client = wrap_openai(openai.Client())

@traceable
def argument_generator(query: str, additional_description: str = "") -> str:
    return (
        client.chat.completions.create(
            model="gpt-5.4",
            messages=[
                {
                    "role": "system",
                    "content": "You are a debater making an argument on a topic."
                    f"{additional_description}"
                    f" The current time is {datetime.now()}",
                },
                {"role": "user", "content": f"The discussion topic is {query}"},
            ],
        )
        .choices[0]
        .message.content
    )

@traceable
def argument_chain(query: str, additional_description: str = "") -> str:
    argument = argument_generator(query, additional_description)
    # ... Do other processing or call other functions...
    return argument

argument_chain("Why is blue better than orange?")
```

也可以直接通过 `Client` 或使用 `RunTree` 手动记录事件。`traceable` 装饰器原本就是用来替你管理 `RunTree` 的。

`RunTree` 用于追踪应用。每个 `RunTree` 对象都必须提供 `name` 和 `run_type`。以下是这两个属性及其他重要属性：

- `name`：`str`，用于说明组件的用途。
- `run_type`：`str`，目前为 `"llm"`、`"chain"` 或 `"tool"` 之一，未来会增加更多选项。
- `inputs`：`dict`，组件的输入。
- `outputs`：`Optional[dict]`，组件返回的值（可选）。
- `error`：`Optional[str]`，调用期间可能产生的错误消息。

```python
from langsmith.run_trees import RunTree

parent_run = RunTree(
    name="My Chat Bot",
    run_type="chain",
    inputs={"text": "Summarize this morning's meetings."},
    # project_name= "Defaults to the LANGSMITH_PROJECT env var"
)
parent_run.post()
# .. My Chat Bot calls an LLM
child_llm_run = parent_run.create_child(
    name="My Proprietary LLM",
    run_type="llm",
    inputs={"prompts": ["You are an AI Assistant. The time is XYZ. Summarize this morning's meetings."]},
)
child_llm_run.post()
child_llm_run.end(
    outputs={"generations": ["I should use the transcript_loader tool to fetch meeting_transcripts from XYZ"]}
)
child_llm_run.patch()
# ..  My Chat Bot takes the LLM output and calls
# a tool / function for fetching transcripts ..
child_tool_run = parent_run.create_child(
    name="transcript_loader",
    run_type="tool",
    inputs={"date": "XYZ", "content_type": "meeting_transcripts"},
)
child_tool_run.post()
# The tool returns meeting notes to the chat bot
child_tool_run.end(outputs={"meetings": ["Meeting1 notes.."]})
child_tool_run.patch()

child_chain_run = parent_run.create_child(
    name="Unreliable Component",
    run_type="tool",
    inputs={"input": "Summarize these notes..."},
)
child_chain_run.post()

try:
    # .... the component does work
    raise ValueError("Something went wrong")
    child_chain_run.end(outputs={"output": "foo"})
    child_chain_run.patch()
except Exception as e:
    child_chain_run.end(error=f"I errored again {e}")
    child_chain_run.patch()
    pass
# .. The chat agent recovers

parent_run.end(outputs={"output": ["The meeting notes are as follows:..."]})
res = parent_run.patch()
res.result()
```

### 从已有运行创建数据集 {#create-a-dataset-from-existing-runs}

将运行记录存储到 LangSmith 后，可以把它们转换为数据集。本例使用 `Client`，也可以用 Web 界面完成，详见 [LangSmith 文档](https://docs.smith.langchain.com/)。

```python
from langsmith import Client

client = Client()
dataset_name = "Example Dataset"
# We will only use examples from the top level AgentExecutor run here,
# and exclude runs that errored.
runs = client.list_runs(
    project_name="my_project",
    execution_order=1,
    error=False,
)

dataset = client.create_dataset(dataset_name, description="An example dataset")
for run in runs:
    client.create_example(
        inputs=run.inputs,
        outputs=run.outputs,
        dataset_id=dataset.id,
    )
```

### 评估运行 {#evaluating-runs}

请参阅 [LangSmith 测试与评估文档](https://docs.smith.langchain.com/evaluation)，了解最新工作流程。

要针对单次运行生成自动反馈，可直接使用 LangSmith 客户端运行评估。

```python
from typing import Optional
from langsmith.evaluation import StringEvaluator

def jaccard_chars(output: str, answer: str) -> float:
    """Naive Jaccard similarity between two strings."""
    prediction_chars = set(output.strip().lower())
    answer_chars = set(answer.strip().lower())
    intersection = prediction_chars.intersection(answer_chars)
    union = prediction_chars.union(answer_chars)
    return len(intersection) / len(union)

def grader(run_input: str, run_output: str, answer: Optional[str]) -> dict:
    """Compute the score and/or label for this run."""
    if answer is None:
        value = "AMBIGUOUS"
        score = 0.5
    else:
        score = jaccard_chars(run_output, answer)
        value = "CORRECT" if score > 0.9 else "INCORRECT"
    return dict(score=score, value=value)

evaluator = StringEvaluator(evaluation_name="Jaccard", grading_function=grader)

runs = client.list_runs(
    project_name="my_project",
    execution_order=1,
    error=False,
)
for run in runs:
    client.evaluate_run(run, evaluator)
```

### 集成 {#integrations}

LangSmith 可以与常用的 LLM 框架轻松集成。

### OpenAI SDK {#openai-sdk}

我们为 [OpenAI SDK](https://platform.openai.com/docs/api-reference) 提供了便捷的包装器。

使用前先设置 LangSmith API 密钥。

```bash
export LANGSMITH_API_KEY=<your-api-key>
```

接下来安装 LangSmith SDK：

```bash
pip install -U langsmith
```

然后包装 OpenAI 客户端：

```python
from openai import OpenAI
from langsmith import wrappers

client = wrappers.wrap_openai(OpenAI())
```

现在可以照常使用 OpenAI 客户端，所有调用都会记录到 LangSmith。

```python
client.chat.completions.create(
    model="gpt-5.4",
    messages=[{"role": "user", "content": "Say this is a test"}],
)
```

OpenAI 客户端常在其他函数内部调用。使用包装后的客户端，并用 `@traceable` 装饰这些函数，即可记录嵌套链路。装饰器的更多用法见[链路追踪文档](https://docs.smith.langchain.com/tracing/faq/logging_and_viewing)。

```python
from langsmith import traceable

@traceable(name="Call OpenAI")
def my_function(text: str):
    return client.chat.completions.create(
        model="gpt-5.4",
        messages=[{"role": "user", "content": f"Say {text}"}],
    )

my_function("hello world")
```

#### OpenAI Agents API（测试版） {#openai-agents-api-beta}

包装后的客户端还可追踪 [Agents API](https://developers.openai.com/api/docs/guides/agents-api/quickstart) 会话。智能体由 OpenAI 托管运行；每轮结束几秒后，系统会从 OpenAI 的链路导出中读取该轮记录，并在后台发送给 LangSmith。

```python
client = wrappers.wrap_openai(OpenAI())

stream = client.beta.agents.sessions.create(
    agent={"model": "gpt-6-astra", "instructions": "Run commands, report output."},
    environment={"type": "openai_hosted"},
    input="Print 6*7 with a shell command.",
    stream=True,
)
result = stream.get_final_result()  # reads the stream until the turn ends

# Deleting a session deletes its OpenAI traces: delete() sends the pending turns first.
client.beta.agents.sessions.delete(result.session_id)
```

1. 你的 OpenAI 组织必须启用链路导出，密钥也必须具备 `api.traces.read` 或 `api.agents.read` 权限。
2. 每个会话对应一条 LangSmith 线程。在 `@traceable` 函数内发起的轮次会嵌套在该线程下。

### Instructor {#instructor}

我们提供了便捷的 [Instructor](https://jxnl.github.io/instructor/) 集成，主要是因为它本身就使用 OpenAI SDK。

使用前先设置 LangSmith API 密钥。

```bash
export LANGSMITH_API_KEY=<your-api-key>
```

接下来安装 LangSmith SDK：

```bash
pip install -U langsmith
```

然后包装 OpenAI 客户端：

```python
from openai import OpenAI
from langsmith import wrappers

client = wrappers.wrap_openai(OpenAI())
```

接着使用 `instructor` 修改 OpenAI 客户端：

```python
import instructor

client = instructor.patch(OpenAI())
```

现在可以照常使用 `instructor`，所有调用都会记录到 LangSmith。

```python
from pydantic import BaseModel

class UserDetail(BaseModel):
    name: str
    age: int

user = client.chat.completions.create(
    model="gpt-5.4",
    response_model=UserDetail,
    messages=[
        {"role": "user", "content": "Extract Jason is 25 years old"},
    ],
)
```

`instructor` 常在其他函数内部调用。使用包装后的客户端，并用 `@traceable` 装饰这些函数，即可记录嵌套链路。装饰器的更多用法见[链路追踪文档](https://docs.smith.langchain.com/tracing/faq/logging_and_viewing)。

```python
@traceable()
def my_function(text: str) -> UserDetail:
    return client.chat.completions.create(
        model="gpt-5.4",
        response_model=UserDetail,
        messages=[
            {"role": "user", "content": f"Extract {text}"},
        ],
    )

my_function("Jason is 25 years old")
```

### Pytest 插件 {#pytest-plugin}

LangSmith 的 pytest 插件让 Python 开发者可以用 pytest 测试用例定义数据集和评估。更多信息见[在线文档](https://docs.smith.langchain.com/evaluation/how_to_guides/pytest)。

该插件随 LangSmith SDK 安装，默认启用。另见 pytest 官方文档：[如何安装和使用插件](https://docs.pytest.org/en/stable/how-to/plugins.html)。

### 更多文档 {#additional-documentation}

要进一步了解 LangSmith 平台，请查阅 [LangSmith 文档](https://docs.smith.langchain.com/)。

### 许可证 {#license}

LangSmith SDK 采用 [MIT 许可证](https://github.com/langchain-ai/langsmith-python/tree/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE)。

仓库在相应的 `COPYRIGHT.txt` 文件中附有部分依赖项的版权信息，其中包括：

- [uuid-utils](https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/licenses/uuid-utils.COPYRIGHT.txt)
- [zstandard](https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/licenses/zstandard.COPYRIGHT.txt)

## 自动生成的 REST 客户端 {#generated-rest-client}

自动生成的底层客户端（`Langsmith` / `AsyncLangsmith`）随同一个包提供。以下内容均由 Stainless 维护。

### 文档 {#documentation}

本库的完整 API 见 [api.md](https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/api.md)。

### 安装 {#installation}

```bash
# install from the production repo
pip install git+ssh://git@github.com/langchain-ai/langsmith-python.git
```

> [!NOTE] 此包[发布到 PyPI](https://www.stainless.com/docs/guides/publish) 后，可改用：`pip install langsmith`。

### 用法 {#usage}

本库的完整 API 见 [api.md](https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/api.md)。

```python
import os
from langsmith import Langsmith

client = Langsmith(
    api_key=os.environ.get("LANGSMITH_API_KEY"),  # This is the default and can be omitted
    tenant_id=os.environ.get("LANGSMITH_TENANT_ID"),  # This is the default and can be omitted
)

page = client.runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)
print(page.items)
```

可以提供 `api_key` 关键字参数，但建议使用 [python-dotenv](https://pypi.org/project/python-dotenv/)，把 `LANGSMITH_API_KEY="My API Key"` 添加到 `.env` 文件中，避免把 API 密钥存入版本控制。

### 异步用法 {#async-usage}

导入 `AsyncLangsmith` 代替 `Langsmith`，并在每次 API 调用前加上 `await`：

```python
import os
import asyncio
from langsmith import AsyncLangsmith

client = AsyncLangsmith(
    api_key=os.environ.get("LANGSMITH_API_KEY"),  # This is the default and can be omitted
    tenant_id=os.environ.get("LANGSMITH_TENANT_ID"),  # This is the default and can be omitted
)

async def main() -> None:
    page = await client.runs.query_v2(
        project_ids=["00000000-0000-0000-0000-000000000000"],
    )
    print(page.items)

asyncio.run(main())
```

除此之外，同步客户端和异步客户端的功能相同。

#### 使用 aiohttp {#with-aiohttp}

异步客户端默认使用 `httpx` 发出 HTTP 请求。若要提高并发性能，也可使用 `aiohttp` 作为 HTTP 后端。

首先安装 `aiohttp`：

```bash
# install from the production repo
pip install 'langsmith[aiohttp] @ git+ssh://git@github.com/langchain-ai/langsmith-python.git'
```

然后实例化客户端并传入 `http_client=DefaultAioHttpClient()`，即可启用：

```python
import os
import asyncio
from langsmith import DefaultAioHttpClient
from langsmith import AsyncLangsmith

async def main() -> None:
    async with AsyncLangsmith(
        api_key=os.environ.get("LANGSMITH_API_KEY"),  # This is the default and can be omitted
        tenant_id=os.environ.get("LANGSMITH_TENANT_ID"),  # This is the default and can be omitted
        http_client=DefaultAioHttpClient(),
    ) as client:
        page = await client.runs.query_v2(
            project_ids=["00000000-0000-0000-0000-000000000000"],
        )
        print(page.items)

asyncio.run(main())
```

### 流式响应 {#streaming-responses}

库支持使用服务器发送事件（Server-Sent Events，SSE）来处理流式响应。

```python
from langsmith import Langsmith

client = Langsmith()

stream = client.runs.streaming.query_v2()
for streaming in stream:
    print(streaming.items)
```

异步客户端使用同样的接口。

```python
from langsmith import AsyncLangsmith

client = AsyncLangsmith()

stream = await client.runs.streaming.query_v2()
async for streaming in stream:
    print(streaming.items)
```

### 使用类型 {#using-types}

嵌套请求参数为 [TypedDict](https://docs.python.org/3/library/typing.html#typing.TypedDict)。响应为 [Pydantic 模型](https://docs.pydantic.dev)，还提供一些辅助方法，例如：

- 序列化为 JSON：`model.to_json()`。
- 转换为字典：`model.to_dict()`。

带类型的请求和响应可在编辑器中提供自动补全和文档提示。若要在 VS Code 中看到类型错误，以便更早发现问题，请将 `python.analysis.typeCheckingMode` 设为 `basic`。

### 分页 {#pagination}

LangChain API 中用于列出结果的方法采用分页。

每个列表响应都提供可自动翻页的迭代器，无需手动逐页请求：

```python
from langsmith import Langsmith

client = Langsmith()

all_runs = []
# Automatically fetches more pages as needed.
for run in client.runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
):
    # Do something with run here
    all_runs.append(run)
print(all_runs)
```

也可用异步方式：

```python
import asyncio
from langsmith import AsyncLangsmith

client = AsyncLangsmith()

async def main() -> None:
    all_runs = []
    # Iterate through items across all pages, issuing requests as needed.
    async for run in client.runs.query_v2(
        project_ids=["00000000-0000-0000-0000-000000000000"],
    ):
        all_runs.append(run)
    print(all_runs)

asyncio.run(main())
```

如需更精细地控制分页，可以使用 `.has_next_page()`、`.next_page_info()` 或 `.get_next_page()`：

```python
first_page = await client.runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)
if first_page.has_next_page():
    print(f"will fetch next page using these details: {first_page.next_page_info()}")
    next_page = await first_page.get_next_page()
    print(f"number of items we just fetched: {len(next_page.items)}")

# Remove `await` for non-async usage.
```

也可直接处理返回的数据：

```python
first_page = await client.runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)

print(f"next page cursor: {first_page.next_cursor}")  # => "next page cursor: ..."
for run in first_page.items:
    print(run.id)

# Remove `await` for non-async usage.
```

### 嵌套参数 {#nested-params}

嵌套参数是使用 `TypedDict` 定义类型的字典，例如：

```python
from langsmith import Langsmith

client = Langsmith()

product_feedback = client.product_feedback.create(
    category="BUG",
    message="x",
    source="LANGSMITH_CLI",
    client={},
)
print(product_feedback.client)
```

### 错误处理 {#handling-errors}

库无法连接 API（例如网络连接故障或超时）时，会抛出 `langsmith.APIConnectionError` 的子类异常。

API 返回非成功状态码（即 4xx 或 5xx）时，会抛出 `langsmith.APIStatusError` 的子类异常，其中包含 `status_code` 和 `response` 属性。

所有错误都继承自 `langsmith.APIError`。

```python
import langsmith
from langsmith import Langsmith

client = Langsmith()

try:
    client.runs.query_v2(
        project_ids=["00000000-0000-0000-0000-000000000000"],
    )
except langsmith.APIConnectionError as e:
    print("The server could not be reached")
    print(e.__cause__)  # an underlying Exception, likely raised within httpx.
except langsmith.RateLimitError as e:
    print("A 429 status code was received; we should back off a bit.")
except langsmith.APIStatusError as e:
    print("Another non-200-range status code was received")
    print(e.status_code)
    print(e.response)
```

错误代码如下：

| 状态码 | 错误类型 |
| --- | --- |
| 400 | `BadRequestError` |
| 401 | `AuthenticationError` |
| 403 | `PermissionDeniedError` |
| 404 | `NotFoundError` |
| 422 | `UnprocessableEntityError` |
| 429 | `RateLimitError` |
| >=500 | `InternalServerError` |
| 不适用 | `APIConnectionError` |

#### 重试 {#retries}

部分错误默认会自动重试 2 次，间隔按指数退避增长，起始间隔较短。默认重试范围包括连接错误（如网络连接问题）、408（请求超时）、409（冲突）、429（请求频率受限）以及状态码大于或等于 500 的内部错误。

可通过 `max_retries` 选项配置重试次数或关闭重试：

```python
from langsmith import Langsmith

# Configure the default for all requests:
client = Langsmith(
    # default is 2
    max_retries=0,
)

# Or, configure per-request:
client.with_options(max_retries=5).runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)
```

#### 超时 {#timeouts}

默认请求在 1.5 分钟后超时。可用 `timeout` 选项配置，它接受浮点数或 [`httpx.Timeout`](https://www.python-httpx.org/advanced/timeouts/#fine-tuning-the-configuration) 对象：

```python
from langsmith import Langsmith

# Configure the default for all requests:
client = Langsmith(
    # 20 seconds (default is 1.5 minutes)
    timeout=20.0,
)

# More granular control:
client = Langsmith(
    timeout=httpx.Timeout(60.0, read=5.0, write=10.0, connect=2.0),
)

# Override per-request:
client.with_options(timeout=5.0).runs.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)
```

超时时会抛出 `APITimeoutError`。

请求超时后[默认重试两次](#retries)。

### 高级用法 {#advanced}

#### 日志 {#logging}

本库使用标准库的 [`logging`](https://docs.python.org/3/library/logging.html) 模块。

把环境变量 `LANGCHAIN_LOG` 设置为 `info` 即可启用日志。

```bash
$ export LANGCHAIN_LOG=info
```

如需更详细的日志，可设为 `debug`。

#### 判断 `None` 表示 `null` 还是字段缺失 {#how-to-tell-whether-none-means-null-or-missing}

在 API 响应中，字段可能显式设为 `null`，也可能完全缺失。在本库中这两种情况的字段值都是 `None`，可通过 `.model_fields_set` 区分：

```python
if response.my_field is None:
    if "my_field" not in response.model_fields_set:
        print('Got json like {}, without a "my_field" key present at all.')
    else:
        print('Got json like {"my_field": null}.')
```

#### 访问原始响应数据（如响应头） {#accessing-raw-response-data-eg-headers}

在任意 HTTP 方法调用前加上 `.with_raw_response.`，即可获取原始响应对象，例如：

```python
from langsmith import Langsmith

client = Langsmith()
response = client.runs.with_raw_response.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
)
print(response.headers.get("X-My-Header"))

run = response.parse()  # get the object that `runs.query_v2()` would have returned
print(run.id)
```

这些方法返回 [`APIResponse`](https://github.com/langchain-ai/langsmith-python/tree/main/src/langsmith/_response.py) 对象。

异步客户端返回结构相同的 [`AsyncAPIResponse`](https://github.com/langchain-ai/langsmith-python/tree/main/src/langsmith/_response.py)，区别只在于读取响应内容的方法可用 `await` 等待。

##### `.with_streaming_response` {#with_streaming_response}

上述接口在发出请求后会立即读取完整响应体。有时你可能不希望这样。

如果要流式读取响应体，请改用 `.with_streaming_response`。它需要上下文管理器，只有在调用 `.read()`、`.text()`、`.json()`、`.iter_bytes()`、`.iter_text()`、`.iter_lines()` 或 `.parse()` 时才读取响应体。使用异步客户端时，这些都是异步方法。

```python
with client.runs.with_streaming_response.query_v2(
    project_ids=["00000000-0000-0000-0000-000000000000"],
) as response:
    print(response.headers.get("X-My-Header"))

    for line in response.iter_lines():
        print(line)
```

必须使用上下文管理器，确保响应能够可靠关闭。

#### 发出自定义或未记录的请求 {#making-customundocumented-requests}

本库为文档列出的 API 提供类型，便于调用。

如果需要访问未在文档中列出的端点、参数或响应属性，仍可使用本库。

##### 未记录的端点 {#undocumented-endpoints}

可用 `client.get`、`client.post` 等 HTTP 方法向未记录的端点发出请求。请求仍会遵循客户端配置，例如重试设置。

```python
import httpx

response = client.post(
    "/foo",
    cast_to=httpx.Response,
    body={"my_param": True},
)

print(response.headers.get("x-foo"))
```

##### 未记录的请求参数 {#undocumented-request-params}

如需显式发送额外参数，可使用 `extra_query`、`extra_body` 和 `extra_headers` 请求选项。

##### 未记录的响应属性 {#undocumented-response-properties}

可以通过类似 `response.unknown_prop` 的方式访问额外字段，也可以使用 [`response.model_extra`](https://docs.pydantic.dev/latest/api/base_model/#pydantic.BaseModel.model_extra) 把 Pydantic 模型上的所有额外字段作为字典取出。

#### 配置 HTTP 客户端 {#configuring-the-http-client}

可以直接覆盖 [httpx 客户端](https://www.python-httpx.org/api/#client)以满足你的用法，包括：

- 使用[代理](https://www.python-httpx.org/advanced/proxies/)。
- 自定义[传输层](https://www.python-httpx.org/advanced/transports/)。
- 使用更多[高级功能](https://www.python-httpx.org/advanced/clients/)。

```python
import httpx
from langsmith import Langsmith, DefaultHttpxClient

client = Langsmith(
    # Or use the `LANGCHAIN_BASE_URL` env var
    base_url="http://my.test.server.example.com:8083",
    http_client=DefaultHttpxClient(
        proxy="http://my.test.proxy.example.com",
        transport=httpx.HTTPTransport(local_address="0.0.0.0"),
    ),
)
```

也可以用 `with_options()` 针对单次请求自定义客户端：

```python
client.with_options(http_client=DefaultHttpxClient(...))
```

#### 管理 HTTP 资源 {#managing-http-resources}

默认情况下，客户端在被[垃圾回收](https://docs.python.org/3/reference/datamodel.html#object.__del__)时会关闭底层 HTTP 连接。也可以用 `.close()` 手动关闭，或用上下文管理器在退出时关闭。

```python
from langsmith import Langsmith

with Langsmith() as client:
    # make requests here
    ...

# HTTP client is now closed
```

#### 沙箱 AWS 身份验证代理 {#sandbox-aws-auth-proxy}

沙箱中的代码需要调用 AWS 服务时，可用沙箱 AWS 身份验证代理。代理把实际 AWS 凭据保存在沙箱之外，并用 SigV4 为受支持的 AWS HTTPS 请求签名。这样沙箱中的代码就能照常使用 AWS SDK，无需将长期 AWS 密钥写入文件、环境变量、命令历史或日志。

以符合工作区用途的名称，把 AWS 凭据保存为 LangSmith 工作区机密。然后用 AWS 身份验证代理配置创建沙箱：

```python
from langsmith.sandbox import (
    SandboxClient,
    aws_auth,
    proxy_config,
    workspace_secret,
)

client = SandboxClient()
auth_config = proxy_config(
    rules=[
        aws_auth(
            access_key_id=workspace_secret("SANDBOX_AWS_ACCESS_KEY_ID"),
            secret_access_key=workspace_secret("SANDBOX_AWS_SECRET_ACCESS_KEY"),
        )
    ],
)

with client.sandbox(
    name="aws-sandbox",
    proxy_config=auth_config,
) as sandbox:
    result = sandbox.run("python your_aws_script.py")
    print(result.stdout)
```

如果应用在创建沙箱时需要传入短期、只写的 AWS 凭据，请用 `opaque_secret("...")` 代替 `workspace_secret(...)`。不接受明文 AWS 凭据值，请将其包装为 `opaque_secret(...)` 值。

#### 沙箱 GCP 身份验证代理 {#sandbox-gcp-auth-proxy}

沙箱中的代码需要调用 Google API 时，可用沙箱 GCP 身份验证代理。代理把服务账号 JSON 保存在沙箱之外，并对自动匹配到的 Google API 主机注入 OAuth 持有者令牌。

把服务账号 JSON 存为 LangSmith 工作区机密，然后用 GCP 身份验证代理配置创建沙箱：

```python
from langsmith.sandbox import (
    SandboxClient,
    gcp_auth,
    proxy_config,
    workspace_secret,
)

client = SandboxClient()
auth_config = proxy_config(
    rules=[
        gcp_auth(
            service_account_json=workspace_secret("SANDBOX_GCP_SERVICE_ACCOUNT_JSON"),
            scopes=["https://www.googleapis.com/auth/devstorage.read_write"],
        )
    ],
)

with client.sandbox(
    name="gcp-sandbox",
    proxy_config=auth_config,
) as sandbox:
    result = sandbox.run("python your_gcp_script.py")
    print(result.stdout)
```

对于短期、只写的服务账号 JSON，请用 `opaque_secret("...")` 包装；不直接接受明文服务账号 JSON。

#### 沙箱挂载 {#sandbox-mounts}

如果 LangSmith 沙箱需要通过文件系统访问对象存储桶或公开 Git 仓库等外部数据，请在创建沙箱时传入 `mount_config`。挂载规范只包含挂载目标，服务提供商凭据留在 `mount_config.auth` 中；后端会据此生成运行时代理的身份验证规则。还可以传入 `proxy_config` 配置与挂载无关的代理行为，包括自定义标头、回调、访问控制和通用出站规则。对同一提供商，显式配置的 AWS 或 GCP 代理认证规则与 `mount_config` 中的认证设置冲突。

S3 挂载需要 AWS 身份验证：

```python
from langsmith.sandbox import (
    aws_auth,
    mount_config,
    s3_mount,
    workspace_secret,
)

mount_cfg = mount_config(
    auth=[
        aws_auth(
            access_key_id=workspace_secret("SANDBOX_AWS_ACCESS_KEY_ID"),
            secret_access_key=workspace_secret("SANDBOX_AWS_SECRET_ACCESS_KEY"),
        )
    ],
    mounts=[
        s3_mount(
            id="customer_data",
            mount_path="/mnt/mounts/customer-data",
            bucket="example-bucket",
            prefix="datasets/customer-data",
            region="us-east-1",
            endpoint_url="https://s3.amazonaws.com",
            path_style=False,
            read_only=False,
        )
    ],
)

with client.sandbox(
    name="s3-mount-sandbox",
    mount_config=mount_cfg,
) as sandbox:
    result = sandbox.run("ls /mnt/mounts/customer-data")
    print(result.stdout)
```

GCS 挂载需要 GCP 身份验证：

```python
from langsmith.sandbox import (
    gcp_auth,
    gcs_mount,
    mount_config,
    workspace_secret,
)

mount_cfg = mount_config(
    auth=[gcp_auth(service_account_json=workspace_secret("SANDBOX_GCP_SERVICE_ACCOUNT_JSON"))],
    mounts=[
        gcs_mount(
            id="customer_data",
            mount_path="/mnt/mounts/customer-data",
            bucket="example-bucket",
            prefix="datasets/customer-data",
        )
    ],
)

with client.sandbox(
    name="gcs-mount-sandbox",
    mount_config=mount_cfg,
) as sandbox:
    result = sandbox.run("ls /mnt/mounts/customer-data")
    print(result.stdout)
```

公开 Git 仓库的挂载无需 AWS 或 GCP 身份验证：

```python
from langsmith.sandbox import git_mount, mount_config

mount_cfg = mount_config(
    mounts=[
        git_mount(
            id="repo",
            mount_path="/mnt/repo",
            remote_url="https://github.com/langchain-ai/langsmith-python.git",
            ref={"type": "branch", "name": "main"},
            refresh_interval_seconds=60,
        )
    ],
)

with client.sandbox(
    name="git-mount-sandbox",
    mount_config=mount_cfg,
) as sandbox:
    result = sandbox.run("ls /mnt/repo")
    print(result.stdout)
```

当远程私有 Git 仓库需要由代理管理身份验证时，可使用低层级的 `proxy_config` 规则。目前尚无专用的高层私有 Git 认证辅助函数。

### 版本管理 {#versioning}

此包通常遵循[语义化版本规范（SemVer）](https://semver.org/spec/v2.0.0.html)。不过，以下可能不向后兼容的变更也可能在次版本中发布：

1. 只影响静态类型，不破坏运行时行为的变更。
2. 对库内部实现的变更，尽管这些实现从技术上说是公开的，但原本并非供外部使用，也未为外部使用编写文档。*如果你依赖此类内部实现，请提交 GitHub issue 告知我们。*
3. 预计在实际使用中不会影响绝大多数用户的变更。

我们重视向后兼容，会尽力让升级过程顺畅。

欢迎反馈，请在 GitHub 提交 [issue](https://www.github.com/langchain-ai/langsmith-python/issues)，报告问题、错误或建议。

#### 查看已安装的版本 {#determining-the-installed-version}

若已升级到最新版，但没有看到预期的新功能，当前 Python 环境可能仍在使用旧版本。

可用下列代码确定运行时使用的版本：

```python
import langsmith

print(langsmith.__version__)
```

### 运行要求 {#requirements}

Python 3.10 或更高版本。

### 参与贡献 {#contributing}

请参阅[贡献指南](https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/CONTRIBUTING.md)。

## API 条目索引 {#api-index}

下方链接选自官方 Python 包索引，便于按类别查找。查看[站内已收录中文条目](/reference/_catalog/python/p/langsmith/)。如需完整的符号列表，可以通过页尾的“官方英文参考”打开原文。

### 类 {#section-classes}

- [`Client`](https://reference.langchain.com/python/langsmith/client/Client)：用于接入 LangSmith 平台的 Python 客户端。
- [`Langsmith`](https://reference.langchain.com/python/langsmith/_client/Langsmith)、[`AsyncLangsmith`](https://reference.langchain.com/python/langsmith/_client/AsyncLangsmith)：自动生成的同步和异步 REST 客户端。
- [`RunTree`](https://reference.langchain.com/python/langsmith/run_trees/RunTree)：以树形结构组织运行记录。
- [`Dataset`](https://reference.langchain.com/python/langsmith/schemas/Dataset)、[`Example`](https://reference.langchain.com/python/langsmith/schemas/Example)、[`Run`](https://reference.langchain.com/python/langsmith/schemas/Run)：数据集、样例和运行记录模型。
- [`StringEvaluator`](https://reference.langchain.com/python/langsmith/evaluation/string_evaluator/StringEvaluator)：字符串评估器。
- [`SandboxClient`](https://reference.langchain.com/python/langsmith/sandbox/_client/SandboxClient)：LangSmith 沙箱客户端。

### 函数 {#section-functions}

- [`traceable`](https://reference.langchain.com/python/langsmith/run_helpers/traceable)：在调用带装饰器的函数时记录链路。
- [`evaluate`](https://reference.langchain.com/python/langsmith/evaluation/_runner/evaluate)、[`aevaluate`](https://reference.langchain.com/python/langsmith/evaluation/_arunner/aevaluate)：运行同步或异步评估。
- [`wrap_openai`](https://reference.langchain.com/python/langsmith/wrappers/_openai/wrap_openai)：包装 OpenAI 客户端以记录调用。

### 模块 {#section-modules}

- [`client`](https://reference.langchain.com/python/langsmith/client)、[`schemas`](https://reference.langchain.com/python/langsmith/schemas)：访问平台所用的客户端和数据模型。
- [`run_helpers`](https://reference.langchain.com/python/langsmith/run_helpers)、[`run_trees`](https://reference.langchain.com/python/langsmith/run_trees)、[`wrappers`](https://reference.langchain.com/python/langsmith/wrappers)：链路追踪辅助功能、运行树和集成包装器。
- [`evaluation`](https://reference.langchain.com/python/langsmith/evaluation)、[`sandbox`](https://reference.langchain.com/python/langsmith/sandbox)：评估与沙箱。

### 类型 {#section-types}

- [`Address`](https://reference.langchain.com/python/langsmith/address/Address)：地址类型。
- [`SCORE_TYPE`](https://reference.langchain.com/python/langsmith/schemas/SCORE_TYPE)、[`VALUE_TYPE`](https://reference.langchain.com/python/langsmith/schemas/VALUE_TYPE)：评估反馈的分数和值类型。

## 随附许可与版权声明 {#notices}

- [LangSmith Python MIT 许可证](/assets/reference-licenses/langsmith-python-LICENSE.txt)
- [`uuid-utils` 版权声明](/assets/reference-licenses/langsmith-python-uuid-utils.COPYRIGHT.txt)
- [`zstandard` 版权声明](/assets/reference-licenses/langsmith-python-zstandard.COPYRIGHT.txt)
