---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup"
title: "CallbackManagerForChainGroup"
qualifiedName: "langchain_core.callbacks.manager.CallbackManagerForChainGroup"
descriptionZh: "链组的同步回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1715"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

链组的同步回调管理器。

## 签名 {#signature}

```python
CallbackManagerForChainGroup(handlers: list[BaseCallbackHandler], inheritable_handlers: list[BaseCallbackHandler] | None=None, parent_run_id: UUID | None=None, *, parent_run_manager: CallbackManagerForChainRun, **kwargs: Any)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handlers"></span>`handlers` | `list[BaseCallbackHandler]` | 是 | 回调处理器列表。 |
| <span id="inheritable_handlers"></span>`inheritable_handlers` | `list[BaseCallbackHandler] \| None` | 否 | 可继承的回调处理器列表。默认值：`None`。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="parent_run_manager"></span>`parent_run_manager` | `CallbackManagerForChainRun` | 是 | 父级运行管理器。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 继承关系 {#extends}

- [`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    handlers: list[BaseCallbackHandler],
    inheritable_handlers: list[BaseCallbackHandler] | None = None,
    parent_run_id: UUID | None = None,
    *,
    parent_run_manager: CallbackManagerForChainRun,
    **kwargs: Any,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `handlers` | `list[BaseCallbackHandler]` |
| `inheritable_handlers` | `list[BaseCallbackHandler] \| None` |
| `parent_run_id` | `UUID \| None` |
| `parent_run_manager` | `CallbackManagerForChainRun` |
| `kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-parent_run_manager-0"></span>[`parent_run_manager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/parent_run_manager)：管理此同步链组所对应的父级链运行。
- <span id="member-ended-1"></span>[`ended`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/ended)：记录同步链组的结束或错误回调是否已经触发。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/copy)：返回此链组回调管理器的副本。处理器、标签和元数据容器会复制，父级运行管理器保持不变。
- <span id="member-merge-1"></span>[`merge()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/merge)：将链组的回调管理器与另一个回调管理器合并。
- <span id="member-on_chain_end-2"></span>[`on_chain_end()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/on_chain_end)：正在跟踪的链组运行结束时调用。
- <span id="member-on_chain_error-3"></span>[`on_chain_error()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForChainGroup/on_chain_error)：链运行出错时调用。

## 继承的成员 {#inherited-members}

### `CallbackManager`

- <span id="inherited-CallbackManager-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_llm_start)
- <span id="inherited-CallbackManager-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_chat_model_start)
- <span id="inherited-CallbackManager-on_chain_start-2"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_chain_start)
- <span id="inherited-CallbackManager-on_tool_start-3"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_tool_start)
- <span id="inherited-CallbackManager-on_retriever_start-4"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_retriever_start)
- <span id="inherited-CallbackManager-on_custom_event-5"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_custom_event)
- <span id="inherited-CallbackManager-configure-6"></span>[`configure()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/configure)

### `BaseCallbackManager`

- <span id="inherited-BaseCallbackManager-handlers-0"></span>[`handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/handlers)
- <span id="inherited-BaseCallbackManager-inheritable_handlers-1"></span>[`inheritable_handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_handlers)
- <span id="inherited-BaseCallbackManager-parent_run_id-2"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/parent_run_id)
- <span id="inherited-BaseCallbackManager-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/tags)
- <span id="inherited-BaseCallbackManager-inheritable_tags-4"></span>[`inheritable_tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_tags)
- <span id="inherited-BaseCallbackManager-metadata-5"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/metadata)
- <span id="inherited-BaseCallbackManager-inheritable_metadata-6"></span>[`inheritable_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_metadata)
- <span id="inherited-BaseCallbackManager-is_async-7"></span>[`is_async`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/is_async)
- <span id="inherited-BaseCallbackManager-add_handler-0"></span>[`add_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_handler)
- <span id="inherited-BaseCallbackManager-remove_handler-1"></span>[`remove_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_handler)
- <span id="inherited-BaseCallbackManager-set_handlers-2"></span>[`set_handlers()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handlers)
- <span id="inherited-BaseCallbackManager-set_handler-3"></span>[`set_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handler)
- <span id="inherited-BaseCallbackManager-add_tags-4"></span>[`add_tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_tags)
- <span id="inherited-BaseCallbackManager-remove_tags-5"></span>[`remove_tags()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_tags)
- <span id="inherited-BaseCallbackManager-add_metadata-6"></span>[`add_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_metadata)
- <span id="inherited-BaseCallbackManager-remove_metadata-7"></span>[`remove_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_metadata)

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)
- <span id="inherited-CallbackManagerMixin-on_chain_start-3"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chain_start)
- <span id="inherited-CallbackManagerMixin-on_tool_start-4"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)
