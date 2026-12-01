---
title: "Parallel extract integration"
titleZh: "Parallel Extract 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/parallel_extract"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ParallelExtractTool 工具。"
integration:
  name: Parallel extract
  pypi: langchain-parallel
---

# Parallel Extract 工具集成


> [Parallel](https://platform.parallel.ai/) 是一个面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

`ParallelExtractTool` 调用 Parallel 的 [Extract API](https://docs.parallel.ai/extract/extract-quickstart)，从网页提取干净的 Markdown 内容，还可根据 `search_objective` 返回有针对性的摘录。将它与 [ParallelSearchTool](/oss/integrations/tools/parallel_search) 配合，即可构建先搜索、再提取的流程。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 软件包最新版本 |
| :--- | :--- | :---: | :---: | :---: |
| [`ParallelExtractTool`](https://reference.langchain.com/python/langchain-parallel/extract_tool/ParallelExtractTool) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) | ❌ | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI 最新版本" height="100" class="rounded" /></a> |

## 配置 {#setup}

此集成包含在 `langchain-parallel` 软件包中。

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

### 凭据 {#credentials}

前往 [Parallel](https://platform.parallel.ai) 注册并生成 API 密钥，然后设置环境变量 `PARALLEL_API_KEY`：

```python
import getpass
import os

if not os.environ.get("PARALLEL_API_KEY"):
    os.environ["PARALLEL_API_KEY"] = getpass.getpass("Parallel API key:\n")
```

## 实例化 {#instantiation}

```python
from langchain_parallel import ParallelExtractTool

tool = ParallelExtractTool()

# Or pass an explicit key, override the base URL, or cap per-URL `full_content` size:
# tool = ParallelExtractTool(
#     api_key="your-api-key",
#     base_url="https://api.parallel.ai",
#     max_chars_per_extract=5000,
# )
```

## 调用 {#invocation}

### 传入参数直接调用 {#invoke-directly-with-args}

```python
result = tool.invoke(
    {"urls": ["https://en.wikipedia.org/wiki/Artificial_intelligence"]}
)

print(result[0]["title"])
print(result[0]["url"])
print(result[0]["content"][:200], "...")
```

在一次调用中传入多个 URL：

```python
result = tool.invoke(
    {
        "urls": [
            "https://en.wikipedia.org/wiki/Machine_learning",
            "https://en.wikipedia.org/wiki/Deep_learning",
            "https://en.wikipedia.org/wiki/Natural_language_processing",
        ]
    }
)

for item in result:
    print(item["title"], "—", item["url"])
```

### 使用 ToolCall 调用 {#invoke-with-a-toolcall}

用模型生成的 `ToolCall` 调用会返回 `ToolMessage`：

```python
model_generated_tool_call = {
    "args": {
        "urls": [
            "https://en.wikipedia.org/wiki/Climate_change",
            "https://en.wikipedia.org/wiki/Renewable_energy",
        ]
    },
    "id": "call_123",
    "name": tool.name,  # "parallel_extract"
    "type": "tool_call",
}

result = tool.invoke(model_generated_tool_call)
```

### 异步用法 {#async-usage}

```python
async def extract_async():
    return await tool.ainvoke(
        {
            "urls": [
                "https://en.wikipedia.org/wiki/Python_(programming_language)",
                "https://en.wikipedia.org/wiki/JavaScript",
            ]
        }
    )

result = await extract_async()
```

### 按目标选择摘录 {#focused-excerpts}

可通过 `search_objective`（或 `search_queries`）指定摘录目标。设置 `full_content=False` 会跳过 Markdown 正文，只返回匹配的摘录：

```python
result = tool.invoke(
    {
        "urls": ["https://en.wikipedia.org/wiki/Artificial_intelligence"],
        "search_objective": "What are the main applications and ethical concerns of AI?",
        "excerpts": {"max_chars_per_result": 2000},
        "full_content": False,
    }
)
```

### 获取策略与全文长度 {#fetch-policy-and-full-content-sizing}

可分别控制缓存、超时和每个 URL 的 `full_content` 上限：

```python
result = tool.invoke(
    {
        "urls": ["https://en.wikipedia.org/wiki/Quantum_computing"],
        "fetch_policy": {
            "max_age_seconds": 86400,
            "timeout_seconds": 60,
            "disable_cache_fallback": False,
        },
        "full_content": {"max_chars_per_result": 5000},
    }
)
```

> [!NOTE]
>
> **`full_content` 的优先级。** 如果调用时显式传入 `FullContentSettings` 或字典，它始终优先于工具级 `max_chars_per_extract`。只有传入普通布尔值 `full_content=True` 时，后者才生效。


### 按 URL 处理错误 {#per-url-error-handling}

提取失败的 URL 会作为设置了 `error_type` 的条目返回，默认允许部分成功：

```python
result = tool.invoke(
    {
        "urls": [
            "https://en.wikipedia.org/wiki/Artificial_intelligence",
            "https://this-domain-does-not-exist-12345.com/",
        ]
    }
)

for item in result:
    if "error_type" in item:
        print("failed:", item["url"], "—", item["content"])
    else:
        print("ok:", item["url"], f"({len(item['content'])} chars)")
```

### 参数 {#parameters}

#### 必填 {#required}

- `urls`：要提取内容的 URL 列表。

#### 可选 {#optional}

- `search_objective`：用于选择摘录的自然语言描述。
- `search_queries`：关键词字符串列表，可与 `search_objective` 一同使用或替代它。
- `excerpts`：逐条结果的摘录设置。传入 `ExcerptSettings(max_chars_per_result=…)` 或字典以控制每条结果的摘录长度。省略则采用 API 默认值。
- `full_content`：设为 `True` 会返回完整 Markdown 内容，长度由工具级 `max_chars_per_extract` 决定；设为 `False` 会跳过正文；也可用 `FullContentSettings(max_chars_per_result=…)` 进行细粒度控制。
- `fetch_policy`：缓存控制，例如 `{"max_age_seconds": 86400, "timeout_seconds": 60}`。
- `max_chars_total`：所有 URL 合计的输出长度上限。
- `client_model` / `session_id`：转发给 Parallel，用于后续归因。

## 串联使用 {#chaining}

将工具绑定到支持工具调用的聊天模型，再用 [`create_agent`](/oss/langchain/agents) 创建并运行智能体：

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

llm = init_chat_model(model="claude-opus-4-8")
agent = create_agent(model=llm, tools=[tool])

agent.invoke({"messages": [("human", "Summarize https://en.wikipedia.org/wiki/Quantum_computing")]})
```

### 先搜索，再提取 {#search--extract}

将 `ParallelSearchTool` 和 `ParallelExtractTool` 交给同一个智能体。模型先通过搜索查找 URL，再对选定页面进一步提取内容。

```python
from langchain_parallel import ParallelSearchTool

search = ParallelSearchTool()
extract = ParallelExtractTool()
agent = create_agent(model=llm, tools=[search, extract])

agent.invoke({
    "messages": [
        ("human", "Find a recent peer-reviewed paper on net-energy-gain fusion and summarize it."),
    ]
})
```

## 响应格式 {#response-format}

```python
[
    {
        "url": "https://example.com/article",
        "title": "Article Title",
        "content": "# Article Title\n\nMain content formatted as markdown...",
        "publish_date": "2026-01-15",
        "excerpts": ["...", "..."],  # if excerpts/search_objective requested
    },
    # Failed extractions:
    {
        "url": "https://failed-site.com",
        "title": None,
        "content": "Error: 404 Not Found",
        "error_type": "http_error",
    },
]
```

## API 参考 {#api-reference}

详细说明请参阅 [`ParallelExtractTool`](https://reference.langchain.com/python/langchain-parallel/extract_tool/ParallelExtractTool) 的 API 参考或 [Parallel Extract 参考](https://docs.parallel.ai/api-reference/extract/extract)。
