---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager"
title: "BaseRunManager"
qualifiedName: "langchain_core.callbacks.manager.BaseRunManager"
descriptionZh: "运行管理器的基类。它是与一次具体运行绑定的回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L477"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

运行管理器的基类。它是与一次具体运行绑定的回调管理器。

## 签名 {#signature}

```python
BaseRunManager(*, run_id: UUID, handlers: list[BaseCallbackHandler], inheritable_handlers: list[BaseCallbackHandler], parent_run_id: UUID | None=None, tags: list[str] | None=None, inheritable_tags: list[str] | None=None, metadata: dict[str, Any] | None=None, inheritable_metadata: dict[str, Any] | None=None)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 运行的 ID。 |
| <span id="handlers"></span>`handlers` | `list[BaseCallbackHandler]` | 是 | 回调处理器列表。 |
| <span id="inheritable_handlers"></span>`inheritable_handlers` | `list[BaseCallbackHandler]` | 是 | 可继承的回调处理器列表。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签列表。默认值：`None`。 |
| <span id="inheritable_tags"></span>`inheritable_tags` | `list[str] \| None` | 否 | 可继承的标签列表。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 元数据。默认值：`None`。 |
| <span id="inheritable_metadata"></span>`inheritable_metadata` | `dict[str, Any] \| None` | 否 | 可继承的元数据。默认值：`None`。 |

## 继承关系 {#extends}

- [`RunManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    run_id: UUID,
    handlers: list[BaseCallbackHandler],
    inheritable_handlers: list[BaseCallbackHandler],
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    inheritable_tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    inheritable_metadata: dict[str, Any] | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `run_id` | `UUID` |
| `handlers` | `list[BaseCallbackHandler]` |
| `inheritable_handlers` | `list[BaseCallbackHandler]` |
| `parent_run_id` | `UUID \| None` |
| `tags` | `list[str] \| None` |
| `inheritable_tags` | `list[str] \| None` |
| `metadata` | `dict[str, Any] \| None` |
| `inheritable_metadata` | `dict[str, Any] \| None` |

## 属性 {#properties}

- <span id="member-run_id-0"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/run_id)：此管理器所绑定的运行 ID。
- <span id="member-handlers-1"></span>[`handlers`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/handlers)：处理本次运行回调的处理器列表。
- <span id="member-inheritable_handlers-2"></span>[`inheritable_handlers`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_handlers)：子级运行会继承的处理器列表。
- <span id="member-parent_run_id-3"></span>[`parent_run_id`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/parent_run_id)：父级运行的 ID；没有父级运行时为 `None`。
- <span id="member-tags-4"></span>[`tags`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/tags)：本次运行的标签。未提供时使用空列表。
- <span id="member-inheritable_tags-5"></span>[`inheritable_tags`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_tags)：子级运行会继承的标签列表。
- <span id="member-metadata-6"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/metadata)：本次运行的元数据。未提供时使用空字典。
- <span id="member-inheritable_metadata-7"></span>[`inheritable_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/inheritable_metadata)：子级运行会继承的元数据。

## 方法 {#methods}

- <span id="member-get_noop_manager-0"></span>[`get_noop_manager()`](https://reference.langchain.com/python/langchain-core/callbacks/manager/BaseRunManager/get_noop_manager)：返回一个不执行任何操作的管理器。

## 继承的成员 {#inherited-members}

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_text-0"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_text)
- <span id="inherited-RunManagerMixin-on_retry-1"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)
- <span id="inherited-RunManagerMixin-on_custom_event-2"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)
