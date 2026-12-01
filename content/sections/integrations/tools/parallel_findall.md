---
title: "Parallel FindAll integration"
titleZh: "Parallel FindAll 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/parallel_findall"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ParallelFindAllTool 工具。"
integration:
  name: Parallel FindAll
  pypi: langchain-parallel
---

# Parallel FindAll 工具集成


> [Parallel](https://platform.parallel.ai/) 是一个面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

`ParallelFindAllTool` 调用 Parallel 的 [FindAll API](https://docs.parallel.ai/findall-api/findall-quickstart) 以发现实体。给定自然语言目标和一组布尔匹配条件，工具会返回经排序、符合所有条件的候选项。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 软件包最新版本 |
| :--- | :--- | :---: | :---: | :---: |
| [`ParallelFindAllTool`](https://reference.langchain.com/python/langchain-parallel/findall/ParallelFindAllTool) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) | ❌ | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI 最新版本" height="100" class="rounded" /></a> |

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

`generator` 是工具级设置。快速迭代时可使用 `"preview"`（免费，最多 10 个候选项）；需要更高质量时，可切换至 `"base"`（默认）、`"core"` 或 `"pro"`。

```python
from langchain_parallel import ParallelFindAllTool

tool = ParallelFindAllTool(generator="preview")
```

## 调用 {#invocation}

### 快速发现（预览生成器） {#quick-discovery-preview-generator}

`preview` 生成器在数秒内返回，最多提供 10 个候选项。`match_limit` 必填；使用 `preview` 时必须在 `[5, 10]` 范围内。

```python
from langchain_parallel import FindAllMatchCondition

result = await tool.ainvoke({
    "objective": "Pure-play public LLM API providers",
    "entity_type": "company",
    "match_conditions": [
        FindAllMatchCondition(
            name="public_us",
            description="Company is publicly traded on a US exchange",
        ),
        FindAllMatchCondition(
            name="llm_api_revenue",
            description="Primary revenue is selling LLM inference via API",
        ),
    ],
    "match_limit": 5,
})

for c in result["candidates"]:
    print(c["name"], "—", c["url"])
```

```text
Anthropic — https://www.anthropic.com
OpenAI — https://www.openai.com
...
```

### 提高运行质量 {#higher-quality-runs}

切换到 `"base"`、`"core"` 或 `"pro"` 后，`match_limit` 最高可设为 1000。这些运行需要数分钟。工具会轮询，直到运行达到终止状态（`completed`、`cancelled` 或 `failed`）。

```python
deep = ParallelFindAllTool(generator="core")

result = await deep.ainvoke({
    "objective": "Independent solar-installer companies based in the EU",
    "entity_type": "company",
    "match_conditions": [
        FindAllMatchCondition(
            name="eu_hq",
            description="Headquartered in an EU country",
        ),
        FindAllMatchCondition(
            name="residential_solar_pv",
            description="Primarily installs residential solar PV",
        ),
    ],
    "match_limit": 50,
})
```

### 排除已查看的候选项 {#excluding-seen-candidates}

传入 `exclude_list=[FindAllExcludeEntry(name=..., url=...)]`，过滤掉已处理的候选项。`name` 和 `url` 均必填。

```python
from langchain_parallel import FindAllExcludeEntry

result = await tool.ainvoke({
    "objective": "Pure-play public LLM API providers",
    "entity_type": "company",
    "match_conditions": [
        FindAllMatchCondition(
            name="llm_api_revenue",
            description="Primary revenue is selling LLM inference via API",
        ),
    ],
    "match_limit": 5,
    "exclude_list": [
        FindAllExcludeEntry(name="OpenAI", url="https://www.openai.com"),
        FindAllExcludeEntry(name="Anthropic", url="https://www.anthropic.com"),
    ],
})
```

### 取消运行 {#cancellation}

`cancel()` 根据 ID 取消正在运行的任务。ID 会返回给发起运行的调用方。如果是在耗时任务中通过 `tool.ainvoke(...)` 启动运行，请先从该次运行获取 `findall_id`，再等待运行完成。

```python
# from another task / handler:
tool.cancel(findall_id)        # sync
await tool.acancel(findall_id) # async
```

### 参数 {#parameters}

#### 必填 {#required}

- `objective`：要查找内容的自然语言描述。
- `entity_type`：描述候选项类别的简短名词，例如 `"company"`、`"researcher"` 或 `"product"`。
- `match_conditions`：由 `FindAllMatchCondition(name=..., description=...)` 组成的列表。每项的两个字段均必填。
- `match_limit`：`[5, 1000]` 范围内的整数。`preview` 生成器将上限进一步限制为 10。

#### 可选 {#optional}

- `exclude_list`：由要跳过的 `FindAllExcludeEntry(name=..., url=...)` 组成的列表。
- `webhook`：用 `FindAllWebhook(url=..., event_types=[...])` 接收运行或候选项事件。
- `metadata`：随运行保存的自定义元数据。
- `timeout`：以秒为单位的轮询超时，默认 600。

## 串联使用 {#chaining}

将工具绑定到支持工具调用的聊天模型，再用 [`create_agent`](/oss/langchain/agents) 创建并运行智能体：

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

llm = init_chat_model(model="claude-haiku-4-5", model_provider="anthropic")
agent = create_agent(model=llm, tools=[tool])

agent.invoke({"messages": [("human", "Find me a few independent EU solar installers.")]})
```

## 响应格式 {#response-format}

```python
{
    "candidates": [
        {
            "candidate_id": "cand_abc",
            "name": "Acme Solar",
            "url": "https://acmesolar.example",
            "description": "...",
            "match_status": "matched",  # or "generated" / "unmatched"
            "output": {
                "<condition_name>": {
                    "type": "match_condition",
                    "value": True,
                    "is_matched": True,
                },
            },
            "basis": [...],  # citations + reasoning per output field
        },
    ],
    "run": {...},          # status info
    "last_event_id": "...",
}
```

## API 参考 {#api-reference}

详细说明请参阅 [`ParallelFindAllTool`](https://reference.langchain.com/python/langchain-parallel/findall/ParallelFindAllTool) 的 API 参考或 [Parallel FindAll API 指南](https://docs.parallel.ai/findall-api/findall-quickstart)。
