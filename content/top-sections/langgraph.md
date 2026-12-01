---
descriptionZh: 用状态、节点和边编排可持续运行的 Python 工作流，按需添加持久化、流式输出与人工介入。
---

# LangGraph 概览

LangGraph 是构建有状态工作流的底层编排框架和运行时。普通 Python 逻辑、模型调用、工具和人工审批可以出现在同一张图中。它不要求使用 [LangChain](https://docs.langchain.com/oss/python/langchain/overview) 的模型或工具抽象。只需要现成的智能体循环时，可从 [LangChain 智能体](/docs/agents/) 或 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) 开始。

## 图是怎样运行的 {#graph-basics}

- **状态（state）**：节点共享的结构化数据。节点返回的是状态更新；如果多步都要写入同一字段，先确定应该覆盖还是累加。
- **节点（node）**：读取状态并返回更新的函数，例如格式化输入、调用模型或查询数据。
- **边（edge）**：决定哪个节点下一步运行。固定边适合已知顺序，条件边适合根据当前状态分支。
- **编译（compile）**：把图的定义变成可执行对象。之后可以调用 `invoke`、使用流式接口，或者配置检查点来恢复执行。

## 快速开始：不用 API Key 跑一张图 {#install}

```bash
pip install -U langgraph
```

以下示例只使用 Python 函数，串联“整理主题”和“生成标题”两个确定性步骤：

```python
from typing import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict, total=False):
    topic: str
    title: str


def normalize_topic(state: State) -> dict:
    return {"topic": state["topic"].strip()}


def make_title(state: State) -> dict:
    return {"title": f"学习笔记：{state['topic']}"}


builder = StateGraph(State)
builder.add_node("normalize_topic", normalize_topic)
builder.add_node("make_title", make_title)
builder.add_edge(START, "normalize_topic")
builder.add_edge("normalize_topic", "make_title")
builder.add_edge("make_title", END)
graph = builder.compile()

print(graph.invoke({"topic": "   LangGraph   "})["title"])
# 学习笔记：LangGraph
```

每个节点只写自己负责的字段。把其中一个节点换成模型调用之前，可以先给纯 Python 流程写测试，确认状态变化和输出符合预期。

## 在真实项目中怎么用 {#capabilities}

- **持久执行**：配置 checkpointer，把图的状态和执行进度与 `thread_id` 关联。需要跨进程恢复时，使用持久后端；仅用内存的后端不能在进程重启后恢复。
- **人工介入**：在需要决定的节点调用 `interrupt()`，用检查点保留状态，再通过同一线程传回决定。因为恢复时会重新进入该节点，暂停之前的外部写入应可安全重试，或者拆到单独节点。
- **流式输出**：客户端可以边运行边获取消息或状态更新；事件流类型应按界面的需求选择。
- **记忆与子图**：用线程内状态保存当前会话历史，用 store 保存跨线程可复用的信息；可把可复用的流程拆成子图。

## 下一步 {#see-also}

- [测试智能体](/docs/test/index/)和[人工介入](/docs/human-in-the-loop/)提供相关的中文实践。
- [LangGraph 图 API（官方英文）](https://docs.langchain.com/oss/python/langgraph/graph-api)介绍条件边和状态更新。
- [官方快速开始（英文）](https://docs.langchain.com/oss/python/langgraph/quickstart)演示一个带模型和工具节点的计算器。
- [持久化（官方英文）](https://docs.langchain.com/oss/python/langgraph/persistence)和[中断（官方英文）](https://docs.langchain.com/oss/python/langgraph/interrupts)解释如何保存检查点、暂停并恢复。
