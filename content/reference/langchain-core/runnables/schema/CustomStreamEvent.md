---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/CustomStreamEvent
title: CustomStreamEvent
kind: class
descriptionZh: 由用户创建的自定义流式事件。
qualifiedName: langchain_core.runnables.schema.CustomStreamEvent
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L176
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

由用户创建的自定义流式事件。

## 签名 {#signature}

```python
class CustomStreamEvent(BaseStreamEvent):
    ...

CustomStreamEvent()
```

## 继承关系 {#extends}

- `BaseStreamEvent`

## 继承的成员 {#inherited-members}

- <span id="inherited-BaseStreamEvent-run_id-0"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/run_id)：随机生成的标识符，用于追踪该 `Runnable` 的运行。
- <span id="inherited-BaseStreamEvent-tags-1"></span>[`tags`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/tags)：生成此事件的 `Runnable` 所关联的标签。
- <span id="inherited-BaseStreamEvent-metadata-2"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/metadata)：生成此事件的 `Runnable` 所关联的元数据。
- <span id="inherited-BaseStreamEvent-parent_ids-3"></span>[`parent_ids`](https://reference.langchain.com/python/langchain-core/runnables/schema/BaseStreamEvent/parent_ids)：与此事件关联的父级运行标识符列表。

## 属性 {#properties}

- <span id="member-event-0"></span>[`event`](https://reference.langchain.com/python/langchain-core/runnables/schema/CustomStreamEvent/event)
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/schema/CustomStreamEvent/name)
- <span id="member-data-2"></span>[`data`](https://reference.langchain.com/python/langchain-core/runnables/schema/CustomStreamEvent/data)
