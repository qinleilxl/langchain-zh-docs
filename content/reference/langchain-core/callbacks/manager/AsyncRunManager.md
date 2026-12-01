---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager"
title: "AsyncRunManager"
qualifiedName: "langchain_core.callbacks.manager.AsyncRunManager"
descriptionZh: "异步运行管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L608"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步运行管理器。

## 签名 {#signature}

```python
AsyncRunManager(*, run_id: UUID, handlers: list[BaseCallbackHandler], inheritable_handlers: list[BaseCallbackHandler], parent_run_id: UUID | None=None, tags: list[str] | None=None, inheritable_tags: list[str] | None=None, metadata: dict[str, Any] | None=None, inheritable_metadata: dict[str, Any] | None=None)
```

## 继承关系 {#extends}

- [`BaseRunManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager)
- [`ABC`](https://docs.python.org/3/library/abc.html#abc.ABC)

## 方法 {#methods}

- <span id="member-get_sync-0"></span>[`get_sync()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager/get_sync)：取得对应的同步 `RunManager`。
- <span id="member-on_text-1"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager/on_text)：收到文本时调用。
- <span id="member-on_retry-2"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncRunManager/on_retry)：收到重试事件时异步执行。

## 继承的成员 {#inherited-members}

### `BaseRunManager`

- <span id="inherited-BaseRunManager-run_id-0"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/run_id)
- <span id="inherited-BaseRunManager-handlers-1"></span>[`handlers`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/handlers)
- <span id="inherited-BaseRunManager-inheritable_handlers-2"></span>[`inheritable_handlers`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_handlers)
- <span id="inherited-BaseRunManager-parent_run_id-3"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/parent_run_id)
- <span id="inherited-BaseRunManager-tags-4"></span>[`tags`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/tags)
- <span id="inherited-BaseRunManager-inheritable_tags-5"></span>[`inheritable_tags`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_tags)
- <span id="inherited-BaseRunManager-metadata-6"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/metadata)
- <span id="inherited-BaseRunManager-inheritable_metadata-7"></span>[`inheritable_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_metadata)
- <span id="inherited-BaseRunManager-get_noop_manager-0"></span>[`get_noop_manager()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/get_noop_manager)

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_custom_event-0"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)
