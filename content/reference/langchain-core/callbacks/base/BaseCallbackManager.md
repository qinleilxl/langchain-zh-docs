---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager"
title: "BaseCallbackManager"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager"
descriptionZh: "回调管理器的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1004"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

回调管理器的基类。

## 签名 {#signature}

```python
BaseCallbackManager(handlers: list[BaseCallbackHandler], inheritable_handlers: list[BaseCallbackHandler] | None=None, parent_run_id: UUID | None=None, *, tags: list[str] | None=None, inheritable_tags: list[str] | None=None, metadata: dict[str, Any] | None=None, inheritable_metadata: dict[str, Any] | None=None)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handlers"></span>`handlers` | `list[BaseCallbackHandler]` | 是 | 回调处理器。 |
| <span id="inheritable_handlers"></span>`inheritable_handlers` | `list[BaseCallbackHandler] \| None` | 否 | 可继承的回调处理器。默认值：`None`。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="inheritable_tags"></span>`inheritable_tags` | `list[str] \| None` | 否 | 可继承的标签。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 元数据。默认值：`None`。 |
| <span id="inheritable_metadata"></span>`inheritable_metadata` | `dict[str, Any] \| None` | 否 | 可继承的元数据。默认值：`None`。 |

## 继承关系 {#extends}

- [`CallbackManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    handlers: list[BaseCallbackHandler],
    inheritable_handlers: list[BaseCallbackHandler] | None = None,
    parent_run_id: UUID | None = None,
    *,
    tags: list[str] | None = None,
    inheritable_tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    inheritable_metadata: dict[str, Any] | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `handlers` | `list[BaseCallbackHandler]` |
| `inheritable_handlers` | `list[BaseCallbackHandler] \| None` |
| `parent_run_id` | `UUID \| None` |
| `tags` | `list[str] \| None` |
| `inheritable_tags` | `list[str] \| None` |
| `metadata` | `dict[str, Any] \| None` |
| `inheritable_metadata` | `dict[str, Any] \| None` |

## 属性 {#properties}

- <span id="member-handlers-0"></span>[`handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/handlers)：当前回调管理器使用的处理器列表。
- <span id="member-inheritable_handlers-1"></span>[`inheritable_handlers`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_handlers)：子级运行会继承的处理器列表。
- <span id="member-parent_run_id-2"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/parent_run_id)：父级运行的 ID；没有父级运行时为 `None`。
- <span id="member-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/tags)：当前回调管理器使用的标签列表。
- <span id="member-inheritable_tags-4"></span>[`inheritable_tags`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_tags)：子级运行会继承的标签列表。
- <span id="member-metadata-5"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/metadata)：当前回调管理器使用的元数据。
- <span id="member-inheritable_metadata-6"></span>[`inheritable_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/inheritable_metadata)：子级运行会继承的元数据。
- <span id="member-is_async-7"></span>[`is_async`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/is_async)：回调管理器是否以异步方式运行。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/copy)：返回回调管理器的副本。
- <span id="member-merge-1"></span>[`merge()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/merge)：将当前回调管理器与另一个回调管理器合并。
- <span id="member-add_handler-2"></span>[`add_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_handler)：向回调管理器添加一个处理器。
- <span id="member-remove_handler-3"></span>[`remove_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_handler)：从回调管理器移除一个处理器。
- <span id="member-set_handlers-4"></span>[`set_handlers()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handlers)：将指定列表设为回调管理器的全部处理器。
- <span id="member-set_handler-5"></span>[`set_handler()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handler)：将指定处理器设为回调管理器中唯一的处理器。
- <span id="member-add_tags-6"></span>[`add_tags()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_tags)：向回调管理器添加标签。
- <span id="member-remove_tags-7"></span>[`remove_tags()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_tags)：从回调管理器移除标签。
- <span id="member-add_metadata-8"></span>[`add_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_metadata)：向回调管理器添加元数据。
- <span id="member-remove_metadata-9"></span>[`remove_metadata()`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_metadata)：从回调管理器移除元数据。

## 继承的成员 {#inherited-members}

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)
- <span id="inherited-CallbackManagerMixin-on_chain_start-3"></span>[`on_chain_start`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chain_start)
- <span id="inherited-CallbackManagerMixin-on_tool_start-4"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)
