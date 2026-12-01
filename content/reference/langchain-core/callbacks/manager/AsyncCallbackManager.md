---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager"
title: "AsyncCallbackManager"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManager"
descriptionZh: "处理 LangChain 回调的异步回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1846"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理 LangChain 回调的异步回调管理器。

## 签名 {#signature}

```python
AsyncCallbackManager(handlers: list[BaseCallbackHandler], inheritable_handlers: list[BaseCallbackHandler] | None=None, parent_run_id: UUID | None=None, *, tags: list[str] | None=None, inheritable_tags: list[str] | None=None, metadata: dict[str, Any] | None=None, inheritable_metadata: dict[str, Any] | None=None)
```

## 继承关系 {#extends}

- [`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)

## 属性 {#properties}

- <span id="member-is_async-0"></span>[`is_async`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/is_async)：返回回调管理器是否以异步方式运行。

## 方法 {#methods}

- <span id="member-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_llm_start)：LLM 开始运行时调用。
- <span id="member-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_chat_model_start)：LLM 开始运行时异步执行。
- <span id="member-on_chain_start-2"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_chain_start)：链开始运行时异步执行。
- <span id="member-on_tool_start-3"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_tool_start)：工具开始运行时调用。
- <span id="member-on_custom_event-4"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_custom_event)：向处理器异步分发自定义事件。
- <span id="member-on_retriever_start-5"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_retriever_start)：检索器开始运行时调用。
- <span id="member-configure-6"></span>[`configure()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/configure)：配置异步回调管理器。

## 继承的成员 {#inherited-members}

### `BaseCallbackManager`

- <span id="inherited-BaseCallbackManager-handlers-0"></span>[`handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/handlers)
- <span id="inherited-BaseCallbackManager-inheritable_handlers-1"></span>[`inheritable_handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_handlers)
- <span id="inherited-BaseCallbackManager-parent_run_id-2"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/parent_run_id)
- <span id="inherited-BaseCallbackManager-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/tags)
- <span id="inherited-BaseCallbackManager-inheritable_tags-4"></span>[`inheritable_tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_tags)
- <span id="inherited-BaseCallbackManager-metadata-5"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/metadata)
- <span id="inherited-BaseCallbackManager-inheritable_metadata-6"></span>[`inheritable_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_metadata)
- <span id="inherited-BaseCallbackManager-copy-0"></span>[`copy()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/copy)
- <span id="inherited-BaseCallbackManager-merge-1"></span>[`merge()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/merge)
- <span id="inherited-BaseCallbackManager-add_handler-2"></span>[`add_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_handler)
- <span id="inherited-BaseCallbackManager-remove_handler-3"></span>[`remove_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_handler)
- <span id="inherited-BaseCallbackManager-set_handlers-4"></span>[`set_handlers()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handlers)
- <span id="inherited-BaseCallbackManager-set_handler-5"></span>[`set_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handler)
- <span id="inherited-BaseCallbackManager-add_tags-6"></span>[`add_tags()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_tags)
- <span id="inherited-BaseCallbackManager-remove_tags-7"></span>[`remove_tags()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_tags)
- <span id="inherited-BaseCallbackManager-add_metadata-8"></span>[`add_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_metadata)
- <span id="inherited-BaseCallbackManager-remove_metadata-9"></span>[`remove_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_metadata)
