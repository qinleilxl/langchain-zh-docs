---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events
title: stream_events
kind: method
descriptionZh: 同步生成事件流。
qualifiedName: langchain_core.runnables.base.Runnable.stream_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1763
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

同步生成事件流。

这是 `astream_events` 的同步对应方法。当 `version='v3'` 时，由实现 v3 流式协议的子类（如 `BaseChatModel` 和 `CompiledGraph`）重写此方法。使用其他版本或直接调用基类方法，都会抛出 `NotImplementedError`。

## 签名 {#signature}

```python
@overload
def stream_events(self, input: Any, config: RunnableConfig | None=None, *, version: Literal['v1', 'v2']='v2', include_names: Sequence[str] | None=None, include_types: Sequence[str] | None=None, include_tags: Sequence[str] | None=None, exclude_names: Sequence[str] | None=None, exclude_types: Sequence[str] | None=None, exclude_tags: Sequence[str] | None=None, **kwargs: Any) -> Iterator[StreamEvent]:
    ...

@overload
def stream_events(self, input: Any, config: RunnableConfig | None=None, *, version: Literal['v3'], **kwargs: Any) -> Iterator[Any]:
    ...

def stream_events(self, input: Any, config: RunnableConfig | None=None, *, version: Literal['v1', 'v2', 'v3']='v2', include_names: Sequence[str] | None=None, include_types: Sequence[str] | None=None, include_tags: Sequence[str] | None=None, exclude_names: Sequence[str] | None=None, exclude_types: Sequence[str] | None=None, exclude_tags: Sequence[str] | None=None, **kwargs: Any) -> Iterator[StreamEvent] | Iterator[Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Any` | 是 | 传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 使用的配置。 默认值：`None`。 |
| <span id="version"></span>`version` | `Literal['v1', 'v2', 'v3']` | 否 | 使用的事件模式版本。`'v3'` 要求子类实现 v3 流式协议。同步调用不支持 `'v1'` 和 `'v2'`。 默认值：`'v2'`。 |
| <span id="include_names"></span>`include_names` | `Sequence[str] \| None` | 否 | 只包含名称匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="include_types"></span>`include_types` | `Sequence[str] \| None` | 否 | 只包含类型匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="include_tags"></span>`include_tags` | `Sequence[str] \| None` | 否 | 只包含标签匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="exclude_names"></span>`exclude_names` | `Sequence[str] \| None` | 否 | 排除名称匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="exclude_types"></span>`exclude_types` | `Sequence[str] \| None` | 否 | 排除类型匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="exclude_tags"></span>`exclude_tags` | `Sequence[str] \| None` | 否 | 排除标签匹配的 `Runnable` 对象所产生的事件。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 异常 {#raises}

调用基类实现时始终抛出 `NotImplementedError`。
