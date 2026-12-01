---
title: "Interrupts"
titleZh: "中断"
source: "https://docs.langchain.com/oss/python/langgraph/interrupts"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 中断

中断让图可以在指定位置暂停执行，等待外部输入后再继续。需要外部输入的人工介入流程就可以用这种方式实现。发生中断时，LangGraph 通过[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)层保存图状态，并持续等待，直到你恢复执行。

可在图节点的任意位置调用 `interrupt()` 来发起中断。它接受任意可序列化为 JSON 的值，并将该值交给调用方。准备继续时，用 `Command` 重新调用图，其中传入的恢复值会成为节点内 `interrupt()` 调用的返回值。

与在指定节点之前或之后暂停的静态断点不同，中断是**动态的**。你可以把它放在代码中的任意位置，并根据应用逻辑有条件地触发。

* **检查点保留执行位置：** 检查点保存器写入当前图的准确状态，方便之后恢复，即便运行出错也一样。
* **`thread_id` 用来定位检查点：** 设定 `config={"configurable": {"thread_id": ...}}`，告诉检查点保存器应加载哪个状态。
* **中断载荷通过 `stream.interrupts` 提供：** 使用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)（`graph.stream_events(..., version="v3")`）时，传给 `interrupt()` 的值出现在 `stream.interrupts` 中；运行因等待输入而暂停时，`stream.interrupted` 为 `True`。

选定的 `thread_id` 相当于持久游标。复用该值可从同一个检查点恢复；改用新值则会开启状态为空的新线程。

## 用 `interrupt` 暂停 {#pause-using-interrupt}

[`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 函数暂停图执行，并向调用方返回一个值。节点内调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 后，LangGraph 会保存当前状态，并等待你提供输入来恢复图的执行。

使用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 需要：

1. 用于持久化图状态的**检查点保存器**。生产环境应使用支持持久化的保存器。
2. 配置中有**线程 ID**，让运行时知道从哪个状态恢复。
3. 在希望暂停的位置调用 `interrupt()`。载荷必须能序列化为 JSON。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import interrupt

def approval_node(state: State):
    # Pause and ask for approval
    approved = interrupt("Do you approve this action?")

    # When you resume, Command(resume=...) returns that value here
    return {"approved": approved}
```

调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 时，依次发生以下情况：

1. **图暂停执行**，停在调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的位置。

2. **保存状态**，通过检查点保存器记录状态，以便以后恢复。生产环境应使用持久化的检查点保存器，例如使用数据库作为后端。

3. **向调用方返回值**。使用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)（`graph.stream_events(..., version="v3")`）时，可通过 `stream.interrupts` 获取；使用默认的 `invoke()` API 时，可从 `__interrupt__` 读取。值可以是任意可序列化为 JSON 的数据，例如字符串、对象或数组。

4. **图持续等待**，直到你带着响应恢复执行。

5. **将响应传回节点**。恢复时，该响应成为 `interrupt()` 调用的返回值。

## 从中断中恢复 {#resuming-interrupts}

中断使执行暂停后，用包含恢复值的 `Command` 再次调用图以恢复运行。恢复值会传回 `interrupt` 调用，这样节点可以用外部输入继续执行。

建议用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)驱动可能中断的图：它通过 `stream.interrupts` 和 `stream.interrupted` 提供中断信息，并通过 `stream.output` 提供最终状态。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command

# Initial run - hits the interrupt and pauses
# thread_id is the persistent pointer (stores a stable ID in production)
config = {"configurable": {"thread_id": "thread-1"}}
stream = graph.stream_events({"input": "data"}, config=config, version="v3")

# Drain the stream to drive the run; stream.output awaits the final state.
final = stream.output

# stream.interrupted is True when the run paused for human input, and
# stream.interrupts contains the payloads passed to interrupt().
if stream.interrupted:
    print(stream.interrupts)
    # > (Interrupt(value='Do you approve this action?'),)

# Resume with the human's response
# The resume payload becomes the return value of interrupt() inside the node
resumed = graph.stream_events(Command(resume=True), config=config, version="v3")
final = resumed.output
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/cd7406ad-294e-4d98-b0ae-d9ed7930e117/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

> [!NOTE]
>
> 默认的 `graph.invoke(...)` API 仍可使用，会在 `result["__interrupt__"]` 下提供中断信息。不需要流式投影时可以使用它；否则优先用 `graph.stream_events(..., version="v3")`。

**恢复时的要点：**

* 恢复时必须使用发生中断时的**同一个线程 ID**。
* 传给 `Command(resume=...)` 的值会成为 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用的返回值。
* 恢复时，从调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的节点开头重跑，因此 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 之前的代码会再次执行。
* 恢复值可以是任意可序列化为 JSON 的值。如果指定了有类型的 `response_schema`，该值还需要通过校验。

> [!WARNING]
>
> `Command(resume=...)` 是**唯一**设计用于作为 `invoke()`、`stream()` 或 `stream_events()` 输入的 `Command` 用法。其他 `Command` 参数（`update`、`goto`、`graph`）用于[从节点函数返回](https://docs.langchain.com/oss/python/langgraph/graph-api.md#command)。不要通过传入 `Command(update=...)` 来继续多轮对话，请改为传入普通的输入字典。

## 定义中断响应结构 {#define-an-interrupt-response-schema}

[`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的 `response_schema` 参数描述图恢复时预期的输入结构。客户端可以用它显示具有类型的输入表单。

> [!NOTE]
>
> 中断响应结构需要 `langgraph>=1.2.12`。

可传入 Pydantic 模型类、`typing_extensions` 的 `TypedDict` 或数据类，用于校验恢复值。LangGraph 将该类型转换为 JSON Schema，放在 `Interrupt.response_schema` 中，与中断的 `value` 载荷分开。向调用方返回的中断，以及检查点任务中的中断，都会提供这个结构。

本例使用 LangGraph 中断测试里的审批结构：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any

from pydantic import BaseModel
from typing_extensions import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import START, StateGraph
from langgraph.types import Command, interrupt


class Decision(BaseModel):
    approved: bool
    note: str | None = None


class State(TypedDict):
    answer: Any


def node(state: State) -> State:
    answer = interrupt({"question": "approve?"}, response_schema=Decision)
    return {"answer": answer}


graph = (
    StateGraph(State)
    .add_node("node", node)
    .add_edge(START, "node")
    .compile(checkpointer=InMemorySaver())
)
config = {"configurable": {"thread_id": "1"}}

result = graph.invoke({"answer": None}, config)
pending = result["__interrupt__"][0]
assert pending.response_schema == Decision.model_json_schema()

result = graph.invoke(Command(resume={"approved": True}), config)
assert result["answer"] == Decision(approved=True)
```

指定类型结构后，`interrupt()` 返回已经校验的对象：Pydantic 模型实例、与 `TypedDict` 对应的字典，或数据类实例。校验与类型转换遵循 Pydantic 的规则。输入无效时抛出 `pydantic.ValidationError`；用同一个线程 ID 传入一份更正后的 `Command(resume=...)`，即可重试。

也可以用 JSON Schema 字典作为 `response_schema`。LangGraph 会原样公开这个字典，但**不会**用它校验恢复值。如果省略 `response_schema`，它的值为 `None`，恢复值不经结构校验直接传入。

Studio 会将中断响应结构渲染成带类型的输入字段，而不是 JSON 编辑器。以下预览展示了包含审批、备注和数值金额字段的示例数据。

![Studio 中断表单，其中有审批开关、备注字段和设为 125.50 的金额字段](https://mintcdn.com/langchain-5e9cc07a/u62GP5wl5NeQqwjE/images/langgraph-interrupt-response-schema.png?fit=max\&auto=format\&n=u62GP5wl5NeQqwjE\&q=85\&s=b10304786d356849862616a60b74aa3d)

## 常见模式 {#common-patterns}

中断的关键能力是暂停执行并等待外部输入。常见用法包括：

* [审批流程](#approve-or-reject)：在执行关键操作之前暂停，例如 API 调用、数据库变更或金融交易。
* [处理多个中断](#handling-multiple-interrupts)：一次调用恢复多个中断时，将各中断 ID 与其恢复值配对。
* [审阅和编辑](#review-and-edit-state)：让人工审阅、修改大语言模型的输出或工具调用，再继续执行。
* [中断工具调用](#interrupts-in-tools)：在执行工具调用前暂停，以便进行审阅或编辑。
* [校验人工输入](#validating-human-input)：在进入下一步前暂停，校验人员提供的输入。

### 处理人工介入中断的流式输出 {#stream-with-human-in-the-loop-hitl-interrupts}

构建带人工介入工作流的交互式智能体时，可以用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)并发读取消息片段与状态快照，同时处理中断。

循环读取 `graph.stream_events(..., version="v3")` 返回的类型化投影，直至运行结束：

* 通过 `stream.messages` 逐词元读取 AI 响应。
* 通过 `stream.values` 查看每步的状态快照。
* 用 `stream.interrupted` 检测中断，并从 `stream.interrupts` 读取中断载荷。
* 用 `Command(resume=...)` 再次调用 `stream_events` 恢复执行，重复这一步，直到 `stream.interrupted` 为假。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command

stream_input: dict | Command = initial_input

while True:
    stream = graph.stream_events(stream_input, config=config, version="v3")

    # Stream LLM message chunks (including any in subgraphs) as they arrive.
    for message in stream.messages:
        for token in message.text:
            display_streaming_content(token)

    # After the run finishes (or pauses), check for interrupts and resume.
    if not stream.interrupted:
        final_state = stream.output
        break

    interrupt_info = stream.interrupts[0].value
    user_response = get_user_input(interrupt_info)
    stream_input = Command(resume=user_response)
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/acab7c09-a2a5-46f3-96fb-15bd36c8df80/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

* **`stream.messages`**：以内容块形式提供聊天模型输出。遍历每条消息的 `message.text` 查看逐词元增量。对于嵌套子图，从 `stream.subgraphs[*].messages` 读取消息片段。
* **`stream.values`**：每一步执行后的完整状态快照。
* **`stream.interrupted` / `stream.interrupts`**：每次运行后，检查图是否暂停，并从 `stream.interrupts` 读取中断载荷。
* **`Command(resume=...)`**：作为下一次 `stream_events` 的输入来恢复执行，循环处理，直到运行正常结束且没有中断。

### 处理多个中断 {#handling-multiple-interrupts}

多个并行分支同时发生中断时，例如扇出的多个节点分别调用 `interrupt()`，可能需要用一次调用恢复多个中断。
一次调用恢复多个中断时，把各中断 ID 映射到对应的恢复值。
这样运行时就能将每个响应与正确的中断配对。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Annotated, TypedDict
import operator

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt


class State(TypedDict):
    vals: Annotated[list[str], operator.add]


def node_a(state):
    answer = interrupt("question_a")
    return {"vals": [f"a:{answer}"]}


def node_b(state):
    answer = interrupt("question_b")
    return {"vals": [f"b:{answer}"]}


graph = (
    StateGraph(State)
    .add_node("a", node_a)
    .add_node("b", node_b)
    .add_edge(START, "a")
    .add_edge(START, "b")
    .add_edge("a", END)
    .add_edge("b", END)
    .compile(checkpointer=InMemorySaver())
)

config = {"configurable": {"thread_id": "1"}}

# Step 1: stream events to drive the run; both parallel nodes hit interrupt() and pause
stream = graph.stream_events({"vals": []}, config, version="v3")
_ = stream.output  # drive the stream to completion
# stream.interrupts contains the pending Interrupt payloads
print(stream.interrupts)
# > (Interrupt(value='question_a', id='...'), Interrupt(value='question_b', id='...'))

# Step 2: resume all pending interrupts at once
resume_map = {
    i.id: f"answer for {i.value}" for i in stream.interrupts
}
resumed = graph.stream_events(Command(resume=resume_map), config, version="v3")

print("Final state:", resumed.output)
# Final state: {'vals': ['a:answer for question_a', 'b:answer for question_b']}
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/abe5fd52-e2d3-41fc-ab1d-c812bc885c3e/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

### 批准或拒绝 {#approve-or-reject}

中断最常见的用法之一是在重要操作前暂停并等待批准。例如，在调用 API、修改数据库或作出其他重要决定前，先让人工确认。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal
from langgraph.types import interrupt, Command

def approval_node(state: State) -> Command[Literal["proceed", "cancel"]]:
    # Pause execution; payload shows up on stream.interrupts (with stream_events) or result["__interrupt__"] (with invoke)
    is_approved = interrupt({
        "question": "Do you want to proceed with this action?",
        "details": state["action_details"]
    })

    # Route based on the response
    if is_approved:
        return Command(goto="proceed")  # Runs after the resume payload is provided
    else:
        return Command(goto="cancel")
```

恢复图时，传入 `True` 表示批准，传入 `False` 表示拒绝：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# To approve
graph.stream_events(Command(resume=True), config=config, version="v3").output

# To reject
graph.stream_events(Command(resume=False), config=config, version="v3").output
```

> [accordion] 完整示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import Literal, Optional, TypedDict
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.graph import END, START, StateGraph
> from langgraph.types import Command, interrupt
>
>
> class ApprovalState(TypedDict):
>     action_details: str
>     status: Optional[Literal["pending", "approved", "rejected"]]
>
>
> def approval_node(state: ApprovalState) -> Command[Literal["proceed", "cancel"]]:
>     # Expose details so the caller can render them in a UI
>     decision = interrupt(
>         {
>             "question": "Approve this action?",
>             "details": state["action_details"],
>         }
>     )
>
>     # Route to the appropriate node after resume
>     return Command(goto="proceed" if decision else "cancel")
>
>
> def proceed_node(state: ApprovalState):
>     return {"status": "approved"}
>
>
> def cancel_node(state: ApprovalState):
>     return {"status": "rejected"}
>
>
> builder = StateGraph(ApprovalState)
> builder.add_node("approval", approval_node)
> builder.add_node("proceed", proceed_node)
> builder.add_node("cancel", cancel_node)
> builder.add_edge(START, "approval")
> builder.add_edge("proceed", END)
> builder.add_edge("cancel", END)
>
> # Use a more durable checkpointer in production
> checkpointer = InMemorySaver()
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "approval-123"}}
> initial = graph.stream_events(
>     {"action_details": "Transfer $500", "status": "pending"},
>     config=config,
>     version="v3",
> )
> _ = initial.output  # drive the stream to completion
> print(initial.interrupts)  # -> (Interrupt(value={'question': ..., 'details': ...}),)
>
> # Resume with the decision; True routes to proceed, False to cancel
> resumed = graph.stream_events(Command(resume=True), config=config, version="v3")
> print(resumed.output["status"])
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/125fbf83-2cf8-4dc7-a148-94f39bc31b8a/r)
> >
> > 打开本示例在 LangSmith 上的公开运行记录。

### 审阅和编辑状态 {#review-and-edit-state}

有时需要让人工先审阅并编辑部分图状态，再继续执行。这样可以纠正大语言模型的结果、补齐信息或进行其他调整。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import interrupt

def review_node(state: State):
    # Pause and show the current content for review (payload surfaces on stream.interrupts)
    edited_content = interrupt({
        "instruction": "Review and edit this content",
        "content": state["generated_text"]
    })

    # Update the state with the edited version
    return {"generated_text": edited_content}
```

恢复时，传入编辑后的内容：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.stream_events(
    Command(resume="The edited and improved text"),  # Value becomes the return from interrupt()
    config=config,
    version="v3",
).output
```

> [accordion] 完整示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
>
> from langgraph.checkpoint.memory import MemorySaver
> from langgraph.graph import END, START, StateGraph
> from langgraph.types import Command, interrupt
>
>
> class ReviewState(TypedDict):
>     generated_text: str
>
>
> def review_node(state: ReviewState):
>     # Ask a reviewer to edit the generated content
>     updated = interrupt(
>         {
>             "instruction": "Review and edit this content",
>             "content": state["generated_text"],
>         }
>     )
>     return {"generated_text": updated}
>
>
> builder = StateGraph(ReviewState)
> builder.add_node("review", review_node)
> builder.add_edge(START, "review")
> builder.add_edge("review", END)
>
> checkpointer = MemorySaver()
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "review-42"}}
> initial = graph.stream_events(
>     {"generated_text": "Initial draft"}, config=config, version="v3"
> )
> _ = initial.output  # drive the stream to completion
> print(initial.interrupts)  # -> (Interrupt(value={'instruction': ..., 'content': ...}),)
>
> # Resume with the edited text from the reviewer
> final_state = graph.stream_events(
>     Command(resume="Improved draft after review"),
>     config=config,
>     version="v3",
> )
> print(final_state.output["generated_text"])  # -> "Improved draft after review"
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/0698f1a4-d39f-459b-be4c-1d189f830d06/r)
> >
> > 打开本示例在 LangSmith 上的公开运行记录。

### 在工具中使用中断 {#interrupts-in-tools}

也可以直接在工具函数内部使用中断。工具每次被调用时都会先暂停并等待批准，人工可以在执行前审阅或编辑该调用。

先定义一个调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langgraph.types import interrupt

@tool
def send_email(to: str, subject: str, body: str):
    """Send an email to a recipient."""

    # Pause before sending; payload surfaces on stream.interrupts when using event streaming
    response = interrupt({
        "action": "send_email",
        "to": to,
        "subject": subject,
        "body": body,
        "message": "Approve sending this email?"
    })

    if response.get("action") == "approve":
        # Resume value can override inputs before executing
        final_to = response.get("to", to)
        final_subject = response.get("subject", subject)
        final_body = response.get("body", body)
        return f"Email sent to {final_to} with subject '{final_subject}'"
    return "Email cancelled by user"
```

想把审批逻辑放在工具自身，使图的不同部分都能复用它时，这种方式很有用。大语言模型仍然可以照常调用工具。工具被调用时，中断会暂停执行，让你批准、编辑或取消这次操作。

> [accordion] 完整示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import sqlite3
> import operator
> from typing import TypedDict, Annotated, Literal
> from langchain.tools import tool
> from langchain_anthropic import ChatAnthropic
> from langgraph.checkpoint.sqlite import SqliteSaver
> from langgraph.graph import StateGraph, START, END
> from langgraph.types import Command, interrupt
> from langchain.messages import AnyMessage, SystemMessage, ToolMessage
>
>
> class AgentState(TypedDict):
>     messages: Annotated[list[AnyMessage], operator.add]
>
>
> @tool
> def send_email(to: str, subject: str, body: str):
>     """Send an email to a recipient."""
>
>     # Pause before sending; payload surfaces on stream.interrupts when using event streaming
>     response = interrupt({
>         "action": "send_email",
>         "to": to,
>         "subject": subject,
>         "body": body,
>         "message": "Approve sending this email?",
>     })
>
>     if response.get("action") == "approve":
>         final_to = response.get("to", to)
>         final_subject = response.get("subject", subject)
>         final_body = response.get("body", body)
>
>         # Actually send the email (your implementation here)
>         print(f"[send_email] to={final_to} subject={final_subject} body={final_body}")
>         return f"Email sent to {final_to}"
>
>     return "Email cancelled by user"
>
>
> model = ChatAnthropic(model="claude-sonnet-4-6").bind_tools([send_email])
> tools_by_name = {"send_email": send_email}
>
>
> def agent_node(state: AgentState):
>     # LLM may decide to call the tool; interrupt pauses before sending
>     result = model.invoke(state["messages"])
>     return {"messages": [result]}
>
> def tool_node(state: AgentState):
>     """Performs the tool call"""
>     result = []
>     for tool_call in state["messages"][-1].tool_calls:
>         tool = tools_by_name[tool_call["name"]]
>         observation = tool.invoke(tool_call["args"])
>         result.append(ToolMessage(content=observation, tool_call_id=tool_call["id"]))
>     return {"messages": result}
>
> def should_continue(state: AgentState) -> Literal["tool_node", END]:
>     """Decide if we should continue the loop or stop based upon whether the LLM made a tool call"""
>     messages = state["messages"]
>     last_message = messages[-1]
>
>     if last_message.tool_calls:
>         return "tool_node"
>     return END
>
> builder = StateGraph(AgentState)
> builder.add_node("agent", agent_node)
> builder.add_node("tool_node", tool_node)
>
> builder.add_edge(START, "agent")
> builder.add_conditional_edges("agent", should_continue, ["tool_node", END])  # Routes to "tools" or END
> builder.add_edge("tool_node", "agent")  # Loop back after tools
>
> checkpointer = SqliteSaver(
>     sqlite3.connect("tool-approval.db", check_same_thread=False)
> )
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "email-workflow"}}
> initial = graph.stream_events(
>     {
>         "messages": [
>             {"role": "user", "content": "Send an email to alice@example.com about the meeting"}
>         ]
>     },
>     config=config,
>     version="v3",
> )
> initial.output  # drive the stream to completion
> print(initial.interrupts)  # -> (Interrupt(value={'action': 'send_email', ...}),)
>
> # Resume with approval and optionally edited arguments
> resumed = graph.stream_events(
>     Command(resume={"action": "approve", "subject": "Updated subject"}),
>     config=config,
>     version="v3",
> )
> print(resumed.output["messages"][-1])  # -> Tool result returned by send_email
> ```

### 校验人工输入 {#validating-human-input}

有时需要校验人工提供的输入，当输入无效时重新询问。建议**每次调用节点只执行一次** `interrupt()`。如果输入无效，把错误信息保存在状态中并从节点返回，再用**条件边**循环回该节点，直到收到有效输入。

> [!WARNING]
>
> **避免在同一个节点内写 `while True` + `interrupt()` 循环。** 每次恢复时，节点都会从头执行（见[中断规则](#rules-of-interrupts)）。如果循环内多次调用 `interrupt()`，每次恢复都会重放之前的所有迭代：第一次恢复重放 1 次，第二次恢复重放 2 次，以此类推。

正确的做法：

1. 将要重新询问的问题保存在状态中，例如 `pending_question`。
2. 节点内**只调用一次** `interrupt()`，并传入状态中当前的问题。
3. 如果答案无效，返回更新后的 `pending_question`，让下次调用重新询问。
4. 用 `add_conditional_edges` 路由回该节点，直到收到有效值。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.types import interrupt


class FormState(TypedDict):
    age: int | None
    pending_question: str | None


def get_age_node(state: FormState):
    question = state.get("pending_question") or "What is your age?"
    answer = interrupt(question)  # called exactly once per invocation
    if isinstance(answer, int) and answer > 0:
        return {"age": answer, "pending_question": None}
    return {"pending_question": f"'{answer}' is not a valid age. Please enter a positive number."}


def route(state: FormState):
    return END if state.get("age") is not None else "collect_age"


builder = StateGraph(FormState)
builder.add_node("collect_age", get_age_node)
builder.add_edge(START, "collect_age")
builder.add_conditional_edges("collect_age", route)
```

本例中，答案无效会让节点返回更新后的问题。在同一次图运行中，条件边会再次调用该节点，新的一次调用会在 `interrupt()` 处暂停。之后恢复时，节点仍会从头运行，因此 `interrupt()` 之前的代码会再次执行。参阅[中断规则](#rules-of-interrupts)。

> [accordion] 完整示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.graph import END, START, StateGraph
> from langgraph.types import Command, interrupt
>
>
> class FormState(TypedDict):
>     age: int | None
>     pending_question: str | None
>
>
> def get_age_node(state: FormState):
>     question = state.get("pending_question") or "What is your age?"
>     answer = interrupt(question)  # called exactly once per node invocation
>     print(f"I got {answer}")  # runs exactly once per resume
>     if isinstance(answer, int) and answer > 0:
>         return {"age": answer, "pending_question": None}
>     return {"pending_question": f"'{answer}' is not a valid age. Please enter a positive number."}
>
>
> def route(state: FormState):
>     # Loop back to collect_age until we have a valid age
>     return END if state.get("age") is not None else "collect_age"
>
>
> builder = StateGraph(FormState)
> builder.add_node("collect_age", get_age_node)
> builder.add_edge(START, "collect_age")
> builder.add_conditional_edges("collect_age", route)
>
> checkpointer = InMemorySaver()
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "form-1"}}
> first = graph.stream_events({"age": None, "pending_question": None}, config=config, version="v3")
> _ = first.output  # drive the stream to completion
> print(first.interrupts)  # -> (Interrupt(value='What is your age?', ...),)
>
> # Provide invalid data; the node re-prompts via the conditional edge
> retry = graph.stream_events(Command(resume="thirty"), config=config, version="v3")
> _ = retry.output
> print(retry.interrupts)  # -> (Interrupt(value="'thirty' is not a valid age...", ...),)
>
> # Provide valid data; route() returns END and the graph finishes
> final = graph.stream_events(Command(resume=30), config=config, version="v3")
> print(final.output["age"])  # -> 30
> ```

## 中断规则 {#rules-of-interrupts}

在节点内调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 时，LangGraph 会抛出一个表示暂停的异常，从而挂起执行。该异常沿调用栈向上传播，由运行时捕获。运行时通知图保存当前状态，并等待外部输入。

你提供所需输入后，运行时会从头重新执行整个节点，不会从 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 所在的那一行接着运行。这意味着 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 之前已经执行的代码会再次运行。为了让中断按预期工作，请遵守下列规则。

### 不要用 try/except 包住 `interrupt` 调用 {#do-not-wrap-interrupt-calls-in-try/except}

[`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 通过抛出特殊异常在调用位置暂停执行。如果把 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 放进 try/except 块，异常可能会被该块捕获，中断就无法传回图。

* ✅ 将 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用与易出错的代码分开。
* ✅ 在 try/except 块中指定具体的异常类型。

```python Separating logic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: interrupting first, then handling
    # error conditions separately
    interrupt("What's your name?")
    try:
        fetch_data()  # This can fail
    except Exception as e:
        print(e)
    return state
```

```python Explicit exception handling theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: catching specific exception types
    # will not catch the interrupt exception
    try:
        name = interrupt("What's your name?")
        fetch_data()  # This can fail
    except NetworkException as e:
        print(e)
    return state
```

* 🔴 不要在未指定异常类型的 try/except 块中包住 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ❌ Bad: wrapping interrupt in bare try/except
    # will catch the interrupt exception
    try:
        interrupt("What's your name?")
    except Exception as e:
        print(e)
    return state
```

### 不要改变同一节点中 `interrupt` 调用的顺序 {#do-not-reorder-interrupt-calls-within-a-node}

同一节点中经常会有多个中断。不谨慎处理，就可能出现意外行为。

一个节点内有多个中断调用时，LangGraph 会为执行该节点的任务维护一份恢复值列表。每次恢复，执行都从节点开头开始。每遇到一个中断，LangGraph 就检查该任务的恢复列表中是否有匹配值。匹配**严格依赖索引**，所以同一节点内中断调用的顺序很重要。

* ✅ 让 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的调用顺序在节点的不同次执行中保持一致。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: interrupt calls happen in the same order every time
    name = interrupt("What's your name?")
    age = interrupt("What's your age?")
    city = interrupt("What's your city?")

    return {
        "name": name,
        "age": age,
        "city": city
    }
```

* 🔴 不要在节点内根据条件跳过 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用。
* 🔴 不要用在不同次执行中结果不确定的逻辑循环调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，例如 `while True` 校验循环。请改用条件边（参阅[校验人工输入](#validating-human-input)）。

```python Skipping interrupts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ❌ Bad: conditionally skipping interrupts changes the order
    name = interrupt("What's your name?")

    # On first run, this might skip the interrupt
    # On resume, it might not skip it - causing index mismatch
    if state.get("needs_age"):
        age = interrupt("What's your age?")

    city = interrupt("What's your city?")

    return {"name": name, "city": city}
```

```python Looping interrupts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ❌ Bad: looping based on non-deterministic data
    # The number of interrupts changes between executions
    results = []
    for item in state.get("dynamic_list", []):  # List might change between runs
        result = interrupt(f"Approve {item}?")
        results.append(result)

    return {"results": results}
```

### 不要在 `interrupt` 调用中返回复杂值 {#do-not-return-complex-values-in-interrupt-calls}

根据所用的检查点保存器，有些复杂值可能不能序列化，例如函数。为了让图适用于不同的部署方式，建议只使用可以可靠序列化的值。

* ✅ 向 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 传入简单、可序列化为 JSON 的类型。
* ✅ 传入仅包含简单值的字典或对象。

```python Simple values theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: passing simple types that are serializable
    name = interrupt("What's your name?")
    count = interrupt(42)
    approved = interrupt(True)

    return {"name": name, "count": count, "approved": approved}
```

```python Structured data theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: passing dictionaries with simple values
    response = interrupt({
        "question": "Enter user details",
        "fields": ["name", "email", "age"],
        "current_values": state.get("user", {})
    })

    return {"user": response}
```

* 🔴 不要向 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 传入函数、类实例或其他复杂对象。

```python Functions theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def validate_input(value):
    return len(value) > 0

def node_a(state: State):
    # ❌ Bad: passing a function to interrupt
    # The function cannot be serialized
    response = interrupt({
        "question": "What's your name?",
        "validator": validate_input  # This will fail
    })
    return {"name": response}
```

```python Class instances theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
class DataProcessor:
    def __init__(self, config):
        self.config = config

def node_a(state: State):
    processor = DataProcessor({"mode": "strict"})

    # ❌ Bad: passing a class instance to interrupt
    # The instance cannot be serialized
    response = interrupt({
        "question": "Enter data to process",
        "processor": processor  # This will fail
    })
    return {"result": response}
```

### `interrupt` 之前的副作用必须具有幂等性 {#side-effects-called-before-interrupt-must-be-idempotent}

中断通过重新运行发起中断的节点来恢复，因此在 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 之前触发的副作用最好具有幂等性。所谓幂等性，就是对同一操作重复执行多次，第一次以后不会再改变结果。

举例来说，某节点通过 API 调用更新一条记录。如果更新以后才调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，恢复该节点时，API 调用会再次执行，可能覆盖第一次的更新，或者创建重复记录。

* ✅ 在 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 之前使用幂等操作。
* ✅ 将有副作用的操作放在 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用之后。
* ✅ 条件允许时，将副作用放到单独的节点。
* ✅ 如果中断持续了较长时间，恢复后先重新读取价格、库存、政策等外部状态，再执行会改变外部状态的操作。不要假定暂停前的条件仍然成立。

以下示例在审批成功后才会执行副作用。如果节点已经提交了副作用，但在完成前失败，重试节点可能会重复执行该操作。请使用幂等操作，或在外部系统中对写入去重。

```python Idempotent operations theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: using upsert operation which is idempotent
    # Running this multiple times will have the same result
    db.upsert_user(
        user_id=state["user_id"],
        status="pending_approval"
    )

    approved = interrupt("Approve this change?")

    return {"approved": approved}
```

```python Side effects after interrupt theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ✅ Good: placing side effect after the interrupt
    # Approval gates this side effect; retries still need idempotency
    approved = interrupt("Approve this change?")

    if approved:
        db.create_audit_log(
            user_id=state["user_id"],
            action="approved"
        )

    return {"approved": approved}
```

```python Separating into different nodes theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def approval_node(state: State):
    # ✅ Good: only handling the interrupt in this node
    approved = interrupt("Approve this change?")

    return {"approved": approved}

def notification_node(state: State):
    # ✅ Good: side effect happens in a separate node
    # Approval gates this side effect; retries still need idempotency
    if (state.approved):
        send_notification(
            user_id=state["user_id"],
            status="approved"
        )

    return state
```

* 🔴 不要在 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 之前执行非幂等操作。
* 🔴 创建记录之前，先检查记录是否已经存在。

```python Creating records theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ❌ Bad: creating a new record before interrupt
    # This will create duplicate records on each resume
    audit_id = db.create_audit_log({
        "user_id": state["user_id"],
        "action": "pending_approval",
        "timestamp": datetime.now()
    })

    approved = interrupt("Approve this change?")

    return {"approved": approved, "audit_id": audit_id}
```

```python Appending to lists theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_a(state: State):
    # ❌ Bad: appending to a list before interrupt
    # This will add duplicate entries on each resume
    db.append_to_history(state["user_id"], "approval_requested")

    approved = interrupt("Approve this change?")

    return {"approved": approved}
```

### 由图外的系统负责审批时 {#when-approval-lives-outside-the-graph}

有些工作流在外部系统中审批并执行任务。此时，恢复值只表示操作者已返回，不代表审批决定本身。

- 在一个节点中将任务提交给外部审批系统，并把任务标识符写入检查点，再在另一个节点中断。
- 恢复时，在外部系统中查询该任务的实际状态。如果还在等待审批，就再次调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，而不是重新提交任务。
- 如果暂停期间权限可能发生变化，执行已获批准的操作前要再次确认权限仍然有效。如果撤销权限必须立即生效，就应在实际提交操作的地方强制执行这项检查。
- 如果请求发生变化，应创建一个新的待审批任务，不能用恢复时传入的数据改写原请求。

## 与作为函数调用的子图一起使用 {#using-with-subgraphs-called-as-functions}

如果在一个节点内调用子图，并且其中触发了 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，父图会从调用子图的**节点开头**重新执行。同样，**子图**也会从调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 的节点开头恢复。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node_in_parent_graph(state: State):
    some_code()  # <-- This will re-execute when resumed
    # Invoke a subgraph as a function.
    # The subgraph contains an `interrupt` call.
    subgraph_result = subgraph.invoke(some_input)
    # ...

def node_in_subgraph(state: State):
    some_other_code()  # <-- This will also re-execute when resumed
    result = interrupt("What's your name?")
    # ...
```

## 使用中断调试 {#debugging-with-interrupts}

调试和测试图时，可以把静态中断当作断点，逐个节点执行。静态中断会在指定节点执行之前或之后触发。编译图时，设置 `interrupt_before` 和 `interrupt_after` 来配置这些断点。

> [!NOTE]
>
> **不建议**在人工介入工作流中使用静态中断。请改用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 函数。

> [tab] 编译时
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> graph = builder.compile(
>     interrupt_before=["node_a"],  # [!code highlight]
>     interrupt_after=["node_b", "node_c"],  # [!code highlight]
>     checkpointer=checkpointer,
> )
>
> # Pass a thread ID to the graph
> config = {
>     "configurable": {
>         "thread_id": "some_thread"
>     }
> }
>
> # Run the graph until the breakpoint
> graph.invoke(inputs, config=config)  # [!code highlight]
>
> # Resume the graph
> graph.invoke(None, config=config)  # [!code highlight]
> ```
>
> 1. 在 `compile` 阶段设置断点。
> 2. `interrupt_before` 指定在哪些节点执行之前暂停。
> 3. `interrupt_after` 指定在哪些节点执行之后暂停。
> 4. 启用断点需要检查点保存器。
> 5. 图持续运行，直至到达第一个断点。
> 6. 传入 `None` 作为输入恢复图。图会运行到下一个断点。

> [tab] 运行时
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {
>     "configurable": {
>         "thread_id": "some_thread"
>     }
> }
>
> # Run the graph until the breakpoint
> graph.invoke(
>     inputs,
>     interrupt_before=["node_a"],  # [!code highlight]
>     interrupt_after=["node_b", "node_c"],  # [!code highlight]
>     config=config,
> )
>
> # Resume the graph
> graph.invoke(None, config=config)  # [!code highlight]
> ```
>
> 1. 使用 `interrupt_before` 和 `interrupt_after` 参数调用 `graph.invoke`。这是运行时配置，每次调用都可以更改。
> 2. `interrupt_before` 指定在哪些节点执行之前暂停。
> 3. `interrupt_after` 指定在哪些节点执行之后暂停。
> 4. 图持续运行，直至到达第一个断点。
> 5. 传入 `None` 作为输入恢复图。图会运行到下一个断点。

> [!TIP]
>
> 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 调试中断。

### 使用 LangSmith Studio {#using-langsmith-studio}

运行图之前，可以在 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md) 界面中设置静态中断。也可以通过该界面查看任意执行位置的图状态。

![Studio 中的静态中断](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/static-interrupt.png?fit=max\&auto=format\&n=dL5Sn6Cmy9pwtY0V\&q=85\&s=5aa4e7cea2ab147cef5b4e210dd6c4a1)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/interrupts.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
