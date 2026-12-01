---
title: "Thinking in the Graph API"
titleZh: "用图 API 思考工作流"
source: "https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api"
descriptionZh: "学习如何用 LangGraph 图 API 的节点、边和共享状态设计智能体。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 用图 API 思考工作流

> 学习如何用 LangGraph 图 API 的节点、边和共享状态设计智能体。

用[图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md)构建智能体时，先将整个过程拆分为一个个独立步骤，称为**节点**；然后定义每个节点作出哪些决定、如何转到下一步；最后用各节点均可读写的共享**状态**把节点连接起来。

本例演示如何用图 API 构建处理客服邮件的智能体。

## 从要自动化的流程出发 {#start-with-the-process-you-want-to-automate}

假设你要构建一个处理客服邮件的 AI 智能体，产品团队提出了以下要求：

```txt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
智能体应该做到：

- 读取客户发来的邮件。
- 按紧急程度和主题分类。
- 搜索相关文档来回答问题。
- 起草合适的回复。
- 将复杂问题转给人工客服。

应能处理的示例：

1. 简单产品问题：“如何重置密码？”
2. 缺陷报告：“导出时选择 PDF 格式，程序就会崩溃。”
3. 紧急账单问题：“我的订阅被扣了两次款！”
4. 功能请求：“能给手机应用加入深色模式吗？”
5. 复杂技术问题：“我们的 API 集成有时会报 504 错误。”
```

本指南分五步实现图 API 智能体。第 1、2 步是规划，第 3 至 5 步把规划落实为状态和节点，最后编译成可以执行的图。

## 第 1 步：把工作流拆成独立步骤 {#step-1-map-out-your-workflow-as-discrete-steps}

先找出流程中彼此独立的步骤。每一步成为一个**节点**，即负责一件具体事情的函数。然后画出这些步骤之间的连接。这些工作可以在写代码之前完成。

![图 API 的控制流：从 START 开始，完成分类与起草，再进入人工审阅或发送，最后到 END](https://mintcdn.com/langchain-5e9cc07a/fVUPpLd2squx_ubj/images/langgraph-graph-thinking-flow.svg?fit=max\&auto=format\&n=fVUPpLd2squx_ubj\&q=85\&s=76cebca75b2c16990b7f0dc883b4a050)

实线箭头是固定边。因为运行前就知道下一节点，所以在构建图时直接声明它们。虚线箭头是在运行时由节点内部通过 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 选择的路径。

确定这些组件后，再明确每个节点负责什么：

* `Read Email`：提取并解析邮件内容。
* `Classify Intent`：用大语言模型判断紧急程度和主题，再路由到搜索、缺陷跟踪或起草回复。
* `Doc Search`：从知识库查找相关信息。
* `Bug Track`：在跟踪系统里创建或更新问题。
* `Draft Reply`：生成合适的回复，再转到人工审阅或发送。
* `Human Review`：将请求转交人工客服审批或处理。
* `Send Reply`：发送回复邮件。

> [!TIP]
>
> 有些节点总是沿固定边前进，例如 `Read Email` 到 `Classify Intent`。其他节点用 `Command` 选择下一步，例如 `Classify Intent`、`Draft Reply` 和 `Human Review`。

## 第 2 步：确定每一步的职责 {#step-2-identify-what-each-step-needs-to-do}

对于第 1 步列出的节点，确定它负责哪类工作、需要哪些上下文。先按下列类型划分，再展开邮件智能体的示例，查看具体字段和重试方案。

> [card] [大语言模型步骤](#llm-steps)
>
> 用于理解、分析、生成文本，或推理并作出决定。

> [card] [数据步骤](#data-steps)
>
> 用于从外部来源查找信息。

> [card] [操作步骤](#action-steps)
>
> 用于执行外部操作。

> [card] [用户输入步骤](#user-input-steps)
>
> 用于需要人工介入的情况。

### 大语言模型步骤 {#llm-steps}

当某一步需要理解、分析、生成文本或根据推理作决定时：

> [accordion] 判断意图
>
> * 静态上下文（提示词）：分类类别、紧急程度的定义、响应格式。
> * 动态上下文（来自状态）：邮件内容、发件人信息。
> * 预期结果：能决定后续路由的结构化分类结果。

> [accordion] 起草回复
>
> * 静态上下文（提示词）：语气要求、公司政策、回复模板。
> * 动态上下文（来自状态）：分类结果、检索结果。
> * 预期结果：可提交审阅的专业邮件回复。

### 数据步骤 {#data-steps}

当某一步需要从外部来源检索信息时：

> [accordion] 搜索文档
>
> * 参数：根据意图和主题构建的查询。
> * 重试策略：启用重试；对暂时性失败采用指数退避。
> * 缓存：可缓存常用查询，减少 API 调用。

### 操作步骤 {#action-steps}

当某一步需要执行外部操作时：

> [accordion] 发送回复
>
> * 执行时机：自动审批或人工审批通过后。
> * 重试策略：启用重试；遇到网络问题时使用指数退避。
> * 不应缓存：每次发送都是独立操作。

> [accordion] 跟踪缺陷
>
> * 执行时机：只要意图为“bug”，就执行。
> * 重试策略：启用重试，避免丢失问题报告。
> * 返回值：需写入回复的工单 ID。

### 用户输入步骤 {#user-input-steps}

当某一步需要人工介入时：

> [accordion] 人工审阅
>
> * 决策所需的上下文：原始邮件、回复草稿、紧急程度和分类。
> * 预期输入格式：表示是否批准的布尔值，以及可选的修改版回复。
> * 触发时机：高紧急程度、账单问题或复杂问题。
> * 拒绝时：结束运行，不发送邮件，由人工在图之外处理。

## 第 3 步：设计状态 {#step-3-design-your-state}

状态是智能体的各个节点都能访问的共享[记忆](https://docs.langchain.com/oss/python/concepts/memory.md)。可以把它看作一本笔记，智能体在工作过程中把得到的信息和作出的决定都记在里面。

### 哪些数据属于状态？ {#what-belongs-in-state}

对每项数据，可以问自己：

> [card] 放入状态
>
> 需要在不同步骤之间保留吗？如果需要，就放入状态。

> [card] 不必存储
>
> 能从其他数据推导出来吗？如果能，用到时再计算，不必存入状态。

对邮件智能体来说，需要记录：

* 原始邮件和发件人信息，之后无法重建。
* 分类结果，后续节点会用到。
* 搜索结果或工单上下文，重新获取成本较高。
* 回复草稿，需要保留到审阅结束。
* 执行元数据，用于调试和恢复。

### 状态保留原始数据，需要时再组织提示词 {#keep-state-raw-format-prompts-on-demand}

> [!TIP]
>
> 在状态中保存原始数据，而不是已格式化的提示词文本。在需要提示词的节点内再格式化。

这样分离有几个好处：

* 不同节点可以按各自的需要格式化同一份数据。
* 可以修改提示词模板，而不更改状态结构。
* 调试时能看到各节点实际收到的数据，而不是预先拼接好的提示词字符串。

现在定义状态，接下来的节点会使用这些字段。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal, TypedDict


class EmailClassification(TypedDict):
    intent: Literal["question", "bug", "billing", "feature", "complex"]
    urgency: Literal["low", "medium", "high", "critical"]
    topic: str
    summary: str


class EmailAgentState(TypedDict):
    email_content: str
    sender_email: str
    email_id: str
    classification: EmailClassification | None
    search_results: list[str] | None  # Docs or ticket context
    draft_response: str | None
```

## 第 4 步：构建节点 {#step-4-build-your-nodes}

节点是接收当前状态并返回更新的 Python 函数。如果该节点还负责选择下一步，请返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)。

### 选择合适的错误处理方式 {#handle-errors-appropriately}

在填写节点函数体前，先考虑每个节点可能怎样失败。为调用外部 API 的节点加上重试，需要人工输入时用 `interrupt()`。可参考下表：

| 错误类型 | 由谁解决 | 策略 | 适用情况 |
| - | - | - | - |
| 暂时性错误（网络问题、速率限制） | 系统自动处理 | 节点重试策略 | 通常重试即可解决的暂时性失败 |
| 大语言模型可恢复的错误（工具失败、解析问题） | 大语言模型 | 把错误存入状态并路由回模型 | 模型可以根据更多上下文调整做法 |
| 用户可以解决的错误（缺少信息、指令不清楚） | 人工 | 用 `interrupt()` 暂停 | 需要用户输入才能继续 |
| 用尽重试后仍可恢复的失败 | 开发者 | `error_handler`（Python）/ `errorHandler`（TypeScript） | 重试耗尽后运行补偿分支 |
| 意外错误 | 开发者 | 让这次运行失败 | 需要修改代码的问题 |

重试策略、超时、补偿处理器、模型可恢复的循环、何时让异常向外传播，以及图级默认值，详见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#recovery-strategies)。

在本示例中，添加可能遇到暂时性失败的节点时，为它设置重试策略：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy

workflow.add_node(
    "search_documentation",
    search_documentation,
    retry_policy=RetryPolicy(max_attempts=3),
)
```

### 实现邮件智能体的节点 {#implementing-the-email-agent-nodes}

将每项工作实现为单独的节点。节点读取共享状态、完成一项工作并返回更新。如果下一步取决于当前步骤的结果，就返回一个包含更新与目标节点的 `Command`。人工审阅也是一个节点：它在函数内调用 `interrupt()`，不需要单独的图组件。

下面的占位代码展示邮件智能体的函数签名、状态更新和路由。请将占位函数体替换为实际的大语言模型调用和 API 集成，并把节点放入第 3 步定义状态的同一个文件中。

在这份演示中，`read_email` 不修改传入数据。保留独立节点仍然有用：可以在分类之前保存检查点，也为以后实现 MIME 解析预留位置。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal

from langgraph.graph import END
from langgraph.types import Command, interrupt


def read_email(state: EmailAgentState) -> dict:
    """Parse and normalize the incoming email."""
    return {}


def classify_intent(
    state: EmailAgentState,
) -> Command[Literal["search_documentation", "bug_tracking", "draft_response"]]:
    """Classify intent and urgency, then route to gather context or draft."""
    # Placeholder: replace with a real LLM call.
    # This heuristic matches the try-out sample so interrupt() runs.
    lowered = state["email_content"].lower()
    if "charged" in lowered or "billing" in lowered:
        classification: EmailClassification = {
            "intent": "billing",
            "urgency": "high",
            "topic": "billing",
            "summary": "Customer reports a billing problem",
        }
    elif "crash" in lowered or "bug" in lowered:
        classification = {
            "intent": "bug",
            "urgency": "medium",
            "topic": "product bug",
            "summary": "Customer reports a bug",
        }
    else:
        classification = {
            "intent": "question",
            "urgency": "low",
            "topic": "general",
            "summary": "Customer question",
        }

    if classification["intent"] in ("question", "feature"):
        goto = "search_documentation"
    elif classification["intent"] == "bug":
        goto = "bug_tracking"
    else:
        goto = "draft_response"

    return Command(update={"classification": classification}, goto=goto)


def search_documentation(
    state: EmailAgentState,
) -> Command[Literal["draft_response"]]:
    """Search knowledge base for relevant information."""
    classification = state.get("classification") or {}
    topic = classification.get("topic", "general")
    return Command(
        update={"search_results": [f"Docs related to {topic}"]},
        goto="draft_response",
    )


def bug_tracking(state: EmailAgentState) -> Command[Literal["draft_response"]]:
    """Create or update a bug tracking ticket."""
    ticket_id = "BUG-12345"
    return Command(
        update={"search_results": [f"Bug ticket {ticket_id} created"]},
        goto="draft_response",
    )


def draft_response(
    state: EmailAgentState,
) -> Command[Literal["human_review", "send_reply"]]:
    """Draft a reply, then route to review or send."""
    classification = state.get("classification") or {}
    context = state.get("search_results") or []
    draft = f"Thanks for your email about {classification.get('topic', 'your request')}."
    if context:
        draft += f" Context: {context[0]}"

    needs_review = (
        classification.get("intent") in ("billing", "complex")
        or classification.get("urgency") in ("high", "critical")
    )
    goto = "human_review" if needs_review else "send_reply"
    return Command(update={"draft_response": draft}, goto=goto)


def human_review(
    state: EmailAgentState,
) -> Command[Literal["send_reply", END]]:
    """Pause for human review, then send or end."""
    classification = state.get("classification") or {}

    # Nodes re-run from the start on resume. Keep work before interrupt() idempotent.
    human_decision = interrupt(
        {
            "email_id": state.get("email_id", ""),
            "original_email": state.get("email_content", ""),
            "draft_response": state.get("draft_response", ""),
            "urgency": classification.get("urgency"),
            "intent": classification.get("intent"),
            "action": "Please review and approve/edit this response",
        }
    )

    if human_decision.get("approved"):
        return Command(
            update={
                "draft_response": human_decision.get(
                    "edited_response", state.get("draft_response", "")
                )
            },
            goto="send_reply",
        )
    # Rejection: human handles the email outside the graph
    return Command(update={}, goto=END)


def send_reply(state: EmailAgentState) -> dict:
    """Send the email response."""
    return {}
```

定义好节点函数后，下一步是将它们连接起来，编译成图。

## 第 5 步：连接各节点 {#step-5-wire-it-together}

把节点连接成图。路由由返回 `Command` 的节点负责，所以只需要少量固定边。编译时传入[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)，这样 `interrupt()` 才能暂停和恢复。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import RetryPolicy

workflow = StateGraph(EmailAgentState)

workflow.add_node("read_email", read_email)
workflow.add_node("classify_intent", classify_intent)
workflow.add_node(
    "search_documentation",
    search_documentation,
    retry_policy=RetryPolicy(max_attempts=3),
)
workflow.add_node(
    "bug_tracking",
    bug_tracking,
    retry_policy=RetryPolicy(max_attempts=3),
)
workflow.add_node("draft_response", draft_response)
workflow.add_node("human_review", human_review)
workflow.add_node("send_reply", send_reply)

workflow.add_edge(START, "read_email")
workflow.add_edge("read_email", "classify_intent")
workflow.add_edge("send_reply", END)

checkpointer = InMemorySaver()
app = workflow.compile(checkpointer=checkpointer)
```

返回 `Command[Literal[...]]` 的 Python 节点，会在类型注解中声明目标节点。LangGraph 据此判断哪些边有效。

### 试运行智能体 {#try-out-your-agent}

编译完成后，用示例邮件调用图。按上面的分类占位逻辑，这封账单邮件会被归为高紧急程度，运行会先起草一封回复，然后在 `interrupt()` 处暂停。这样可以练习如何恢复运行。首次调用和恢复调用必须使用相同的 `thread_id`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command

config = {"configurable": {"thread_id": "customer_123"}}

result = app.invoke(
    {
        "email_content": "I was charged twice for my subscription! This is urgent!",
        "sender_email": "customer@example.com",
        "email_id": "email_123",
    },
    config,
)
# The graph pauses at human_review when urgency is high

app.invoke(
    Command(
        resume={
            "approved": True,
            "edited_response": "We sincerely apologize for the double charge. I've initiated an immediate refund...",
        }
    ),
    config,
)
```

图在 `interrupt()` 处暂停，将状态写入检查点保存器并等待。使用 `Command(resume=...)` 恢复时，`human_review` 节点会从头运行，`interrupt()` 返回你提供的恢复值，图继续执行。`thread_id` 将这次对话的状态关联起来。

## 总结和后续步骤 {#summary-and-next-steps}

### 关键要点 {#key-insights}

这个邮件智能体展示了图 API 的设计思路：

> [card] [将流程拆成独立步骤](#step-1-map-out-your-workflow-as-discrete-steps)
>
> 每个节点专注做好一件事。图在节点边界保存检查点，出错和恢复时需要重做的工作更少。

> [card] [状态是共享的记忆](#step-3-design-your-state)
>
> 保存原始数据，不保存格式化文本。不同节点可以按不同方式使用同一份信息。

> [card] [节点是函数](#step-4-build-your-nodes)
>
> 节点接收状态、完成工作并返回更新。需要路由的节点用 `Command` 同时返回更新和下一目标。

> [card] [错误处理属于流程的一部分](#handle-errors-appropriately)
>
> 对暂时性失败，设置节点重试策略；对用户可解决的问题，用 `interrupt()` 暂停；遇到意外错误，让运行失败。

> [card] [将人工输入作为流程的一部分](https://docs.langchain.com/oss/python/langgraph/interrupts.md)
>
> `interrupt()` 会暂停执行并保存状态。恢复时节点会从头运行，所以应确保 `interrupt()` 之前的操作具有幂等性。

> [card] [保持图结构精简](#step-5-wire-it-together)
>
> 只声明必要的边。由需要动态路由的节点返回 `Command`，可以明确跟踪控制流。

### 节点粒度的取舍 {#node-granularity-trade-offs}

大多数应用可沿用上面的拆分方式。如果在考虑合并还是拆分节点，可参考本节。

LangGraph 在**节点**边界保存检查点。如果运行在中断或失败后恢复，会从之前停止的节点开头重新执行。节点越小，保存检查点越频繁，需要重做的工作也越少。

上述划分适合邮件智能体，原因如下：

* **隔离外部服务：** Doc Search 和 Bug Track 是不同节点，重试只影响各自的 API 调用。
* **便于查看：** 分类是独立节点，可以在下一步开始前查看结构化结果。
* **区分失败情况：** 模型调用、数据查询和邮件发送可分别设置重试策略。
* **利于测试：** 小节点更便于做单元测试，也更容易复用。

把 `Read Email` 和 `Classify Intent` 合并为一个节点也是可行的。但两个步骤之间不再有检查点，失败时需要把两步都重跑。对多数智能体而言，单独保留节点能让执行过程更容易观察，这项收益值得保留。

是否缓存搜索结果，是应用在节点函数内作出的选择，LangGraph 不规定应该使用哪种缓存 API。节点更多不一定会降低运行速度：默认采用[异步持久性模式](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#durability-modes)，在后台写入检查点。

### 接下来学什么 {#where-to-go-from-here}

本指南介绍了图 API 的设计方法。可以继续阅读下列操作指南和相关内容：

> [card] [构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)
>
> 了解如何选择状态、控制流、Send、Command 和节点配置。

> [card] [定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)
>
> 状态结构、归约器、消息和私有通道。

> [card] [控制流](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)
>
> 顺序、分支、循环和递归次数上限。

> [card] [Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)
>
> 实现 MapReduce 扇出，或在同一步更新状态并路由。

> [card] [配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)
>
> 重试、超时、运行时上下文和缓存。

> [card] [人工介入模式](https://docs.langchain.com/oss/python/langgraph/interrupts.md)
>
> 工具审批、批量审批和其他中断模式。

> [card] [添加记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)
>
> 短期记忆使用检查点保存器，长期记忆使用存储。

> [card] [容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)
>
> 重试、超时、错误处理器和图级默认值。

> [card] [子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)
>
> 用嵌套图处理复杂的多步操作。

> [card] [流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)
>
> 向用户实时提供进度更新。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/thinking-in-graph-api.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
