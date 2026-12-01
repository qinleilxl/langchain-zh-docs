---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/event
title: event
kind: attribute
descriptionZh: 事件名称遵循格式 `on_[runnable_type]_(start|stream|end)`。
qualifiedName: langchain_core.runnables.schema.BaseStreamEvent.event
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L102
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

事件名称遵循格式 `on_[runnable_type]_(start|stream|end)`。

`Runnable` 的类型包括：

- **llm**：非聊天模型。
- **chat_model**：聊天模型。
- **prompt**：例如 `ChatPromptTemplate`。
- **tool**：通过 `@tool` 装饰器定义，或通过继承 `Tool` 或 `BaseTool` 实现的工具。
- **chain**：多数 `Runnable` 对象属于此类。

事件进一步分为以下几种：

- **start**：`Runnable` 开始执行时。
- **stream**：`Runnable` 正在流式输出时。
- **end**：`Runnable` 执行结束时。

开始、流式输出和结束事件具有略有不同的 `data` 内容。

详情见 [`EventData`](https://reference.langchain.com/python/langchain-core/runnables/schema/EventData)。

## 签名 {#signature}

```python
event: str
```
