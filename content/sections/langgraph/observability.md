---
title: "LangSmith Observability"
titleZh: "LangSmith 可观测性"
source: "https://docs.langchain.com/oss/python/langgraph/observability"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# LangSmith 可观测性

追踪记录（trace）包含智能体从输入走到输出的各个步骤，每一步对应一次运行（run）。你可以在 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-observability) 中以可视化方式查看这些执行步骤。先[为智能体开启追踪](https://docs.langchain.com/langsmith/trace-with-langgraph.md)，然后就能：

* [调试在本地运行的智能体](https://docs.langchain.com/langsmith/observability-studio.md#debug-langsmith-traces)。
* [评估智能体的表现](https://docs.langchain.com/oss/python/langchain/test/evals.md)。
* [监控智能体](https://docs.langchain.com/langsmith/dashboards.md)。

## 开始前的准备 {#prerequisites}

开始前请准备：

* **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-observability) 免费注册或登录。
* **LangSmith API 密钥**：按照[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)指南获取。

## 开启追踪 {#enable-tracing}

> [!NOTE]
>
> 首次发送追踪记录前，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)指定智能体标识符和环境。如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

设置以下环境变量，以开启智能体的追踪：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY=<your-api-key>
```

追踪记录会显示在配置时指定的目标中。

详情参阅[追踪 LangGraph](https://docs.langchain.com/langsmith/trace-with-langgraph.md)。

## 有选择地追踪 {#trace-selectively}

你可以用 LangSmith 的 `tracing_context` 上下文管理器，仅追踪选定的调用或智能体的特定部分：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import langsmith as ls

# This WILL be traced
with ls.tracing_context(enabled=True):
    agent.invoke({"messages": [{"role": "user", "content": "Send a test email to alice@example.com"}]})

# This will NOT be traced (if LANGSMITH_TRACING is not set)
agent.invoke({"messages": [{"role": "user", "content": "Send another email"}]})
```

## 选择智能体和环境 {#select-an-agent-and-environment}

用 `LANGSMITH_AGENT_ID` 和 `LANGSMITH_AGENT_ENVIRONMENT` 选择已注册的智能体和环境。如果要按请求分别路由，请在代码中传入智能体地址。参阅[将追踪记录写入智能体](https://docs.langchain.com/langsmith/log-traces-to-agent.md)。

如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

## 为追踪记录添加元数据 {#add-metadata-to-traces}

可以用自定义元数据和标签为追踪记录添加注释：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = agent.invoke(
    {"messages": [{"role": "user", "content": "Send a welcome email"}]},
    config={
        "tags": ["production", "email-assistant", "v1.0"],
        "metadata": {
            "user_id": "user_123",
            "session_id": "session_456",
            "environment": "production"
        }
    }
)
```

`tracing_context` 也接受标签和元数据，便于更细致地控制：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
with ls.tracing_context(
    enabled=True,
    tags=["production", "email-assistant", "v1.0"],
    metadata={"user_id": "user_123", "session_id": "session_456", "environment": "production"}):
    response = agent.invoke(
        {"messages": [{"role": "user", "content": "Send a welcome email"}]}
    )
```

这些自定义元数据和标签会附在 LangSmith 的追踪记录上。

> [!TIP]
>
> 关于如何利用追踪记录调试、评估和监控智能体，参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)。

## 用匿名化防止敏感数据进入追踪记录 {#use-anonymizers-to-prevent-logging-of-sensitive-data-in-traces}

如果不想把敏感数据发送到 LangSmith，可以先遮蔽它们。你可以创建[匿名化处理器](https://docs.langchain.com/langsmith/mask-inputs-outputs.md#rule-based-masking-of-inputs-and-outputs)，再通过配置
把它们应用到图上。下面的示例会遮蔽发往 LangSmith 的追踪记录中符合美国社会保障号码格式 XXX-XX-XXXX 的内容。

```python Python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.tracers.langchain import LangChainTracer
from langgraph.graph import StateGraph, MessagesState
from langsmith import Client
from langsmith.anonymizer import create_anonymizer

anonymizer = create_anonymizer([
    # Matches SSNs
    { "pattern": r"\b\d{3}-?\d{2}-?\d{4}\b", "replace": "<ssn>" }
])

tracer_client = Client(anonymizer=anonymizer)
tracer = LangChainTracer(client=tracer_client)
# Define the graph
graph = (
    StateGraph(MessagesState)
    ...
    .compile()
    .with_config({'callbacks': [tracer]})
)
```

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/observability.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
