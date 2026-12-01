---
title: "Backward compatibility"
titleZh: "向后兼容性"
source: "https://docs.langchain.com/oss/python/langgraph/backward-compatibility"
descriptionZh: "更新生产环境的 LangGraph 图代码，同时避免中断正在运行的任务。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 向后兼容性

> 更新生产环境的 LangGraph 图代码，同时避免中断正在运行的任务。

生产软件需要持续更新，新需求、错误修复和重构最终都会反映到图代码中。LangGraph 会用最新部署的图处理现有线程已经[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)的状态，所以就现有检查点而言，每次发布都相当于一次需要向后兼容的 API 变更。

有些工作流引擎会把一次运行固定在启动时使用的代码版本，LangGraph 则立即对*所有*线程应用最新的图。这既包括新线程，也包括从检查点恢复的线程。这样很方便，修复无需额外操作就能应用到还在进行的对话和智能体。但你要考虑每项更改会怎样影响在旧版代码下启动的运行。

要留意以下三类兼容性问题，大致按出现频率排列：

1. [技术兼容性](#technical-compatibility)：最常见。新代码仍须能加载已有状态，并根据该状态执行。
2. [业务兼容性](#business-compatibility)：较少见。即使代码已更改，现有运行也应继续遵守旧业务逻辑。
3. [非确定性](#non-determinism)：适用于[函数式 API](https://docs.langchain.com/oss/python/langgraph/functional-api.md)。

> [!TIP]
>
> 关于运行时默认支持哪些图拓扑和状态变更，请参阅[图的迁移](https://docs.langchain.com/oss/python/langgraph/graph-api.md#graph-migrations)。本页其余部分介绍超出默认支持范围的变更可以采用哪些做法。

## 技术兼容性 {#technical-compatibility}

技术兼容性类似于微服务 API 的破坏性变更。这里的“API”是图代码与[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#checkpointer-libraries)已经为现有线程持久化的数据之间的约定。线程恢复时，LangGraph 会反序列化保存的状态，按名称把它分发给某个节点，并要求该节点返回符合状态结构的值。

常见的技术兼容性问题包括：

* **重命名或移除节点**，而线程仍停在该节点或即将进入它。例如，线程因 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 暂停，或检查点保存的条件边仍指向旧名称。恢复时，LangGraph 无法按保存的名称找到节点，运行就会失败。恢复总是从先前停止执行的节点开头开始；节点不存在，就无处恢复。
* **重命名或移除状态键**，而旧检查点仍包含该键，或下游节点仍读取该键。
* **收紧状态字段的要求**，例如把 `Optional` 字段改为必填、缩小类型范围、增加一个没有默认值的必填字段。现有检查点将不符合新的状态结构。

边的拓扑结构*不会*持久化到检查点中。只要节点仍存在，就可以安全地增删或调整它们之间的边，不影响进行中的线程。根据[图的迁移](https://docs.langchain.com/oss/python/langgraph/graph-api.md#graph-migrations)中的说明，唯一可能破坏已中断线程的拓扑变更是重命名或移除节点。

### 建议做法 {#recommended-patterns}

* 将新增状态字段定义为 `NotRequired`，或使用 `Optional[...] = None`，以便旧检查点仍能通过校验：

  ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
  from typing import NotRequired
  from typing_extensions import TypedDict

  class State(TypedDict):
      messages: list
      summary: NotRequired[str]  # [!code ++]
  ```

* 要移除某个字段，先将它标记为弃用。至少等一轮现有运行结束，再从状态结构中移除它。即使没有节点读取它，也先保留定义，让现有检查点仍能加载。

* 重命名时*先添加，再移除*。保留旧字段或旧节点，同时添加新的。在弃用过渡期内同时写入两个字段，或让路由兼容两个节点。确认没有仍在运行的线程依赖旧名称后，再移除旧字段或节点。

* 让节点函数能容忍未知的键。`TypedDict` 在运行时会忽略额外的键，因此旧版代码遗留的状态不会报错，除非节点显式读取某个缺失的键。

* 正式上线前，在预发布环境中用[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)和 [`graph.get_state`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state) 抽查现有线程在新代码下的表现。

### 查找尚未完成的线程 {#detecting-in-flight-threads}

移除节点、重命名状态键，或进行其他旧线程无法兼容的更改前，先确认是否还有线程停在即将撤下的代码版本。LangGraph 本身不会为线程状态维护搜索索引，因此具体做法取决于图运行在哪里。

**部署在 [LangSmith](https://docs.langchain.com/langsmith/deployment.md) 上。** 使用 Agent Server 的线程搜索按状态筛选。`status` 字段接受 `idle`、`busy`、`interrupted` 和 `error`，所以可以批量查询 `interrupted` 或 `busy` 线程，也可以用元数据筛选进一步缩小范围。参阅[按线程状态筛选](https://docs.langchain.com/langsmith/use-threads.md#filter-by-thread-status)和[列出线程](https://docs.langchain.com/langsmith/use-threads.md#list-threads)。

**LangGraph 可以运行在任何环境。** 使用 [LangSmith 追踪](https://docs.langchain.com/oss/python/langgraph/observability.md)监控生产环境中的节点进入和退出情况。要判断某个节点或状态字段是否已不再出现在任何活跃的代码路径中，这是最可靠的信号。

**已知 `thread_id`。** 可以直接检查该线程：

* [`graph.get_state(config)`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state) 返回最新检查点，包括线程暂停所在的节点及所有待处理的中断。
* [`graph.get_state_history(config)`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state_history) 按时间顺序返回该线程的完整检查点列表。

如果不确定，就先保留已弃用的节点或字段，直到 Agent Server 的线程列表和追踪记录都显示它不再被使用。

## 业务兼容性 {#business-compatibility}

有些更改在技术上有效，每个现有检查点仍能加载，所有节点也能正常找到，但新图的*业务含义*与旧图不同。新行为适用于新线程，却不应追溯应用到按旧逻辑启动的线程。

例如，原有流程是 `intake → triage → respond`，现在准备在 `triage` 与 `respond` 之间插入新的 `policy_check` 步骤：

* 已经通过 `triage` 的线程应该直接进入 `respond`，继续沿用旧流程。
* 新线程应该运行完整的新流程。

建议在线程启动时将对应的*行为版本*记录到状态，再用[条件边](https://docs.langchain.com/oss/python/langgraph/graph-api.md#conditional-edges)按版本分流：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import NotRequired
from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    request: str
    flow_version: NotRequired[int]
    response: NotRequired[str]


def intake(state: State) -> dict:
    # Stamp new threads with the current flow version. Existing threads
    # that resume past `intake` keep whatever value was already saved.
    return {"flow_version": state.get("flow_version", 2)}


def triage(state: State) -> dict: ...
def policy_check(state: State) -> dict: ...
def respond(state: State) -> dict: ...


def after_triage(state: State) -> str:
    if state.get("flow_version", 1) >= 2:
        return "policy_check"
    return "respond"


builder = StateGraph(State)
builder.add_node("intake", intake)
builder.add_node("triage", triage)
builder.add_node("policy_check", policy_check)
builder.add_node("respond", respond)
builder.add_edge(START, "intake")
builder.add_edge("intake", "triage")
builder.add_conditional_edges("triage", after_triage, ["policy_check", "respond"])
builder.add_edge("policy_check", "respond")
builder.add_edge("respond", END)

graph = builder.compile()
```

从 `triage` 之后恢复的旧线程会读取已保存状态里的 `flow_version`，或回退到默认版本 v1，然后跳过 `policy_check`。新线程从 `intake` 开始，写入 `flow_version=2` 并走新路径。全部 v1 线程执行完后，就可以删除版本标记和条件边。

这种模式只有在*线程启动时*就设置版本才有效，也就是在到达任何需要按版本分流的分支前。设置得太晚，现有线程在读到分支时就可能还没有版本值。

## 非确定性 {#non-determinism}

这一问题只适用于[函数式 API](https://docs.langchain.com/oss/python/langgraph/functional-api.md)，以及[图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md)**节点**内的[**任务**](https://docs.langchain.com/oss/python/langgraph/functional-api.md#task)或 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用。普通图 API **节点**在恢复时[从节点函数开头重新运行](https://docs.langchain.com/oss/python/langgraph/graph-api.md#re-execution-and-idempotency)，所以副作用必须设计为幂等。不过，除非这个**节点**中使用了**任务**或 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，否则无需保持这些调用的顺序。

函数式 API 的**入口点**会编译成单个**节点**。运行恢复后，它从头重放入口点函数体，并利用已缓存的 [`@task`](https://reference.langchain.com/python/langgraph/func/task) 结果跳过已完成的工作。以下两类更改会破坏这种机制：

* **增加、移除或重新排列在恢复点之前的 `@task` 调用或 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用。** LangGraph 按这些调用在重放中的位置匹配缓存结果和恢复值。位置发生偏移后，可能把缓存值用到另一次调用上。
* **在 `@task` 之外引入非确定性操作**，例如直接在入口点函数体中调用 `time.time()`、`random.random()` 或网络服务。重放时，它们可能返回与首次运行不同的值，并改变控制流。

更多细节和示例见函数式 API 指南中的[确定性](https://docs.langchain.com/oss/python/langgraph/functional-api.md#determinism)和[常见问题](https://docs.langchain.com/oss/python/langgraph/functional-api.md#common-pitfalls)。

若要对仍有运行未完成的 `@entrypoint` 做较大的代码更改，可以采用以下较安全的做法：

* 等尚未结束的运行完成，再部署更改。
* 把新增逻辑包装成新的 `@task`，使其结果可以单独保存到检查点。
* 在 `langgraph.json` 中为新行为注册一个不同名称的图入口点，并将新线程路由到那里。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/backward-compatibility.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
