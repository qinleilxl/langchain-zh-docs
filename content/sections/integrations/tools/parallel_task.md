---
title: "Parallel Task API integration"
titleZh: "Parallel Task API 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/parallel_task"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ParallelTaskRunTool 工具。"
integration:
  name: Parallel Task API
  pypi: langchain-parallel
---

# Parallel Task API 集成


> [Parallel](https://platform.parallel.ai/) 是一个面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

[Task API](https://docs.parallel.ai/task-api/task-quickstart) 可通过不同档位的处理器执行研究级任务，档位从 `lite` 到 `ultra`，各自还有 `-fast` 变体。`langchain-parallel` 提供四种 LangChain 接口，本页逐一介绍，方便按任务选择。

## 如何选择接口？ {#which-surface-should-i-use}

- **可由智能体调用的单个临时问题**：`ParallelTaskRunTool`（`BaseTool`）。
- **一份耗时、汇集多个来源的报告**：`ParallelDeepResearch`（`Runnable`）。
- **对列表批量补充信息，并为输入和输出指定类型**：`ParallelEnrichment`（`Runnable`）。
- **需要完全控制运行请求结构的底层批处理**：`ParallelTaskGroup`（普通类）。

四种接口默认使用 `-fast` 处理器变体，在准确度相近的情况下，速度为同档位非快速版本的 2 至 5 倍。如果最高质量比延迟更重要，可去掉 `-fast` 后缀。完整列表见[选择处理器](https://docs.parallel.ai/task-api/guides/choose-a-processor)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 接口类型 | 默认处理器 | 软件包 |
| :--- | :--- | :--- | :--- |
| [`ParallelTaskRunTool`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelTaskRunTool) | `BaseTool` | `lite-fast` | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) |
| [`ParallelDeepResearch`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelDeepResearch) | `Runnable` | `pro-fast` | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) |
| [`ParallelTaskGroup`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelTaskGroup) | 普通类 | `lite-fast` | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) |
| [`ParallelEnrichment`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelEnrichment) | `Runnable` | `core-fast` | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) |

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

## ParallelTaskRunTool {#paralleltaskruntool}

`ParallelTaskRunTool` 是一个可由智能体调用的 `BaseTool`。它同步运行单个任务，并返回结构化 `output`、逐字段的 `basis` 引用以及 `run_id`。

```python
from langchain_parallel import ParallelTaskRunTool

tool = ParallelTaskRunTool()
result = tool.invoke({"input": "Who founded SpaceX, in one sentence?"})

print(result["output"]["content"])
print("run_id:", result["run"]["run_id"])
```

`result["output"]` 始终为字典，回答文本位于 `result["output"]["content"]`，逐字段引用位于 `result["output"]["basis"]`。可传入 `task_output_schema`，让 `content` 以解析后的、符合 Pydantic 结构的字典返回，而不是自由文本字符串：

```python
from pydantic import BaseModel, Field

class FounderFact(BaseModel):
    founder: str = Field(description="Full name of the founder")
    year: int = Field(description="Year the company was founded")

structured = ParallelTaskRunTool(task_output_schema=FounderFact)
res = structured.invoke({"input": "Who founded SpaceX and in what year?"})

print(res["output"]["content"])
print(res["output"]["basis"])  # citations + reasoning + confidence per field
```

```text
{'founder': 'Elon Musk', 'year': 2002}
[{'field': 'founder', 'citations': [...], 'reasoning': '...', 'confidence': 'high'}, ...]
```

### parse_basis：引用和低置信度字段 {#parse_basis-citations--low-confidence-fields}

需要判断置信度的调用方通常都得编写类似的代码，遍历结果以查找引用、低置信度字段和 `interaction_id`。`parse_basis()` 可以代为处理：

```python
from langchain_parallel import parse_basis

parsed = parse_basis(res)
print("citations per field:", {f: len(c) for f, c in parsed["citations_by_field"].items()})
print("low-confidence fields:", parsed["low_confidence_fields"])
print("interaction_id:", parsed["interaction_id"])
```

### 串联多轮调用 {#multi-turn-chaining}

结果字典在顶层提供 `interaction_id`。下次调用时将其作为 `previous_interaction_id` 传入，即可跨轮次串联上下文：

```python
first = tool.invoke({"input": "Who founded SpaceX?"})
followup = tool.invoke({
    "input": "And what year was it founded?",
    "previous_interaction_id": first["interaction_id"],
})
```

## ParallelDeepResearch {#paralleldeepresearch}

`ParallelDeepResearch` 是一个 `Runnable`，默认使用 `pro-fast`（“探索性网页研究”的 `-fast` 变体）。需要最全面的多来源报告时，请传入 `processor="ultra"`。

```python
from langchain_parallel import ParallelDeepResearch

research = ParallelDeepResearch()
result = research.invoke("Summarize the state of net-energy-gain fusion research as of 2026.")
print(result["output"]["content"])
```

> [!NOTE]
>
> 深度研究需要等待。`pro-fast` 通常耗时数分钟，`pro` 和 `ultra` 可能更久。在生产环境中，请配置 Webhook（参见 [验证 Webhook 签名](#webhook-signature-verification)），不要阻塞在 `invoke` 上。


如需带类型的深度研究结果，请传入 `output_schema`：

```python
class CityFact(BaseModel):
    capital: str
    population_millions: float

typed = ParallelDeepResearch(output_schema=CityFact)
out = typed.invoke("Capital and population (in millions) of France?")
print(out["output"]["content"])
```

## ParallelTaskGroup {#paralleltaskgroup}

`ParallelTaskGroup` 创建任务组，将运行分发出去并收集结果。需要细粒度控制批处理请求结构时可直接使用，否则建议使用 `ParallelEnrichment` 执行带类型的批量运行。

```python
from langchain_parallel import ParallelTaskGroup

group = ParallelTaskGroup()
results = group.run([
    "Founder of Anthropic? One sentence.",
    "Founder of OpenAI? One sentence.",
])

for r in results:
    print(r["output"]["content"])
```

`ParallelTaskGroup` 提供同步的 `run` 和异步的 `arun`。延迟取决于该批中最慢的一次运行和所选处理器。`lite-fast` 通常数秒返回，更高档位可能需要数分钟。

## ParallelEnrichment {#parallelenrichment}

`ParallelEnrichment` 封装了 `ParallelTaskGroup`，使用基于输入和输出 Pydantic 架构构建的 `default_task_spec`。它将 Pydantic 实例转换为字典，分发批处理，并按输入顺序返回结果。

```python
from langchain_parallel import ParallelEnrichment

class CompanyInput(BaseModel):
    company: str = Field(description="Company name")

class CompanyOutput(BaseModel):
    headquarters: str
    founding_year: int

enricher = ParallelEnrichment(
    input_schema=CompanyInput,
    output_schema=CompanyOutput,
)
results = enricher.invoke([
    CompanyInput(company="Anthropic"),
    {"company": "OpenAI"},
])

for r in results:
    print(r["output"]["content"])
```

`ParallelEnrichment` 会阻塞，直到所有输入都处理完成。用默认的 `core-fast` 处理器执行较复杂的批处理通常要等数分钟。处理较短字段时可传入更快的处理器，批量较大时可交由后台工作进程执行。

## build_task_spec {#build_task_spec}

`build_task_spec` 接受 Pydantic 类、原始 JSON Schema 字典或文本描述，返回可直接用于 `client.task_run.create` 或 `add_runs(default_task_spec=...)` 的 `TaskSpec` 字典。想完全控制 `ParallelTaskRunTool` 或 `ParallelTaskGroup` 的运行请求结构时可使用它。

```python
from langchain_parallel import build_task_spec

spec = build_task_spec(input_schema=CompanyInput, output_schema=CompanyOutput)
print(list(spec.keys()))  # ['output_schema', 'input_schema']
```

## BYOMCP：接入自有 MCP 服务器 {#byomcp-bring-your-own-mcp-server}

`ParallelTaskRunTool` 和 `ParallelDeepResearch` 接受 `mcp_servers=[McpServer(...)]`，可让运行使用 Streamable HTTP MCP 端点。

```python
from langchain_parallel import McpServer

mcp = McpServer(
    name="my_internal_mcp",
    url="https://example.com/mcp",
    headers={"Authorization": "Bearer ..."},
)

tool_with_mcp = ParallelTaskRunTool(mcp_servers=[mcp])
result = tool_with_mcp.invoke({"input": "What's our latest internal release?"})
```

## 验证 Webhook 签名 {#webhook-signature-verification}

耗时任务可以通过 Webhook 投递结果。用 `verify_webhook` 验证签名（Standard Webhooks 方案：对 `<webhook-id>.<webhook-timestamp>.<body>` 执行 HMAC-SHA256，结果用 Base64 编码，采用 `v1,<sig>` 格式，并支持防重放）。完整的投递约定请参阅 [Webhook 配置](https://docs.parallel.ai/resources/webhook-setup)。

```python
from langchain_parallel import verify_webhook

ok = verify_webhook(
    body,
    webhook_id=request.headers["webhook-id"],
    webhook_timestamp=request.headers["webhook-timestamp"],
    webhook_signature=request.headers["webhook-signature"],
    secret=os.environ["PARALLEL_WEBHOOK_SECRET"],
)
if not ok:
    raise PermissionError("invalid webhook signature")
```

## 串联使用 {#chaining}

将 `ParallelTaskRunTool` 绑定到支持工具调用的聊天模型，再用 [`create_agent`](/oss/langchain/agents) 创建并运行智能体：

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

llm = init_chat_model(model="claude-opus-4-8")
agent = create_agent(model=llm, tools=[tool])

agent.invoke({"messages": [("human", "Look up Anthropic's founding year.")]})
```

## API 参考 {#api-reference}

详细说明请参阅 [`ParallelTaskRunTool`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelTaskRunTool)、[`ParallelDeepResearch`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelDeepResearch)、[`ParallelTaskGroup`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelTaskGroup) 或 [`ParallelEnrichment`](https://reference.langchain.com/python/langchain-parallel/tasks/ParallelEnrichment) 的 API 参考，也可参阅 [Parallel Task API 指南](https://docs.parallel.ai/task-api/task-quickstart)。
