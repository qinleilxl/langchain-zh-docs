---
title: "Persistence"
titleZh: "持久化"
source: "https://docs.langchain.com/oss/python/langgraph/persistence"
descriptionZh: "LangGraph 的持久化层通过检查点保存器提供短期记忆，通过存储提供长期记忆。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 持久化

> LangGraph 的持久化层通过检查点保存器提供短期记忆，通过存储提供长期记忆。

持久化让 LangGraph 应用可以在一次图运行结束后继续保留有用的信息。智能体需要接续对话、从中断中恢复、在失败后继续，或跨多次交互记住信息时，都离不开持久化。

LangGraph 提供两套互补的持久化机制：

* **[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)**将指定线程的图状态持久化为检查点。它提供线程内的短期记忆，可用于接续对话、支持人工介入、回到先前状态，以及实现容错。
* **[存储](https://docs.langchain.com/oss/python/langgraph/stores.md)**在图状态之外持久化应用自定义的数据。它提供跨线程的长期记忆，可保存用户偏好、事实和共享知识。

大多数应用可以同时使用两者：[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)记录当前线程的状态，[存储](https://docs.langchain.com/oss/python/langgraph/stores.md)保留需要跨线程使用的信息。

## 快速入门 {#quickstart}

编译图时可以传入检查点保存器、存储，或同时传入两者：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.store.memory import InMemoryStore

checkpointer = InMemorySaver()
store = InMemoryStore()

graph = builder.compile(checkpointer=checkpointer, store=store)

result = graph.invoke(
    {"messages": [{"role": "user", "content": "Hi, my name is Bob."}]},
    {"configurable": {"thread_id": "thread-1"}},
)
```

> [!NOTE]
>
> **Agent Server 自动处理持久化**
> 使用 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 时，不需要手动实现或配置检查点保存器与存储。服务器会在后台处理持久化基础设施。

## 检查点保存器与存储的区别 {#checkpointer-vs-store}

| | 检查点保存器 | 存储 |
| - | - | - |
| 保存的数据 | 图状态快照 | 应用自定义的键值数据 |
| 作用范围 | 单个线程 | 跨线程 |
| 记忆类型 | 线程内的短期记忆 | 跨线程的长期记忆 |
| 典型用途 | 接续对话、人工介入、时间旅行和容错 | 用户偏好、事实和共享知识 |
| 访问方式 | 在图的配置中传入 `thread_id` | 在节点或应用代码中读写数据项 |
| 完整指南 | [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md) | [存储](https://docs.langchain.com/oss/python/langgraph/stores.md) |

## 常见问题排查 {#troubleshooting-common-issues}

### PostgresSaver：`thread_id` 过长 {#postgressaver-thread_id-too-long}

使用 `PostgresSaver` 或 `AsyncPostgresSaver` 时，`thread_id` 保存在长度有限的列中。如果 `thread_id` 超过该列的长度限制，数据库会报错。

**解决方法：** 将 `thread_id` 的长度控制在 255 个字符以内。如果需要确定性的 ID，可使用 UUID 或哈希值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.utils.uuid import uuid7
config = {"configurable": {"thread_id": str(uuid7())[:255]}}
```

### `MemorySaver` 重启后不会保留检查点 {#memorysaver-does-not-persist-between-restarts}

`MemorySaver` 和 `InMemorySaver` 将检查点保存在内存中。进程一旦重启，所有检查点都会丢失。

**解决方法：** 在生产环境使用支持持久化的检查点保存器：

* `PostgresSaver`：支持异步操作的 PostgreSQL 存储。
* `SqliteSaver`：用于开发的本地文件存储。

### 检查点无限增长 {#checkpoints-growing-unboundedly}

随着对话变长，检查点会不断累积。这可能会增加延迟和存储成本。

**解决方法：** 定期清理旧检查点，或设置保留策略：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.postgres import PostgresSaver

checkpointer = PostgresSaver.from_conn_string("postgresql://...")
checkpointer.setup()  # Creates tables with indexes
# Consider adding a cron job to delete checkpoints older than N days
```

### 从父图访问子图的状态 {#state-access-from-parent-graph-to-subgraph}

子图更新状态后，父图可能无法立即看到变化。这是因为各子图分别管理自己的检查点命名空间。

**解决方法：** 需要跨图访问的数据可[通过 Store 共享状态](https://docs.langchain.com/oss/python/langgraph/stores.md)，也可以配置子图将数据写入父图的检查点。

## 后续步骤 {#next-steps}

* [使用检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)持久化并查看线程状态。
* [使用存储](https://docs.langchain.com/oss/python/langgraph/stores.md)持久保存跨线程数据。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/persistence.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
