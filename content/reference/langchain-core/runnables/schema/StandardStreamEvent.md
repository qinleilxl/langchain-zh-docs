---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/StandardStreamEvent
title: StandardStreamEvent
kind: class
descriptionZh: 按照 LangChain 事件数据约定生成的标准流式事件。
qualifiedName: langchain_core.runnables.schema.StandardStreamEvent
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L164
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

按照 LangChain 事件数据约定生成的标准流式事件。

## 签名 {#signature}

```python
class StandardStreamEvent(BaseStreamEvent):
    ...

StandardStreamEvent()
```

## 继承关系 {#extends}

- `BaseStreamEvent`

## 继承的成员 {#inherited-members}

- <span id="inherited-BaseStreamEvent-event-0"></span>[`event`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/event)：事件名称遵循格式 `on_[runnable_type]_(start|stream|end)`。
- <span id="inherited-BaseStreamEvent-run_id-1"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/run_id)：随机生成的标识符，用于追踪该 `Runnable` 的运行。
- <span id="inherited-BaseStreamEvent-tags-2"></span>[`tags`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/tags)：生成此事件的 `Runnable` 所关联的标签。
- <span id="inherited-BaseStreamEvent-metadata-3"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/metadata)
- <span id="inherited-BaseStreamEvent-parent_ids-4"></span>[`parent_ids`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/parent_ids)：与此事件关联的父级运行标识符列表。

## 属性 {#properties}

- <span id="member-data-0"></span>[`data`](https://reference.langchain.com/python/langchain-core/runnables/schema/StandardStreamEvent/data)
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/schema/StandardStreamEvent/name)
