---
source: https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer
title: StreamTransformer
kind: class
descriptionZh: 消费协议事件并创建自定义派生流的扩展点。
qualifiedName: langgraph.stream._types.StreamTransformer
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/stream/_types.py#L44
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

用于创建自定义流投影的扩展点。

转换器观察流经 `StreamMux` 的协议事件，构建带类型的派生投影，例如 `StreamChannel` 或 promise。

将转换器的 `_native` 设为 `True`，其投影键除了会出现在 `run.extensions` 中，还会直接作为运行流的属性公开。

子类必须实现 `init`，并至少重写 `process` 或 `aprocess` 中的一项。`finalize`、`afinalize`、`fail` 和 `afail` 是可选钩子，默认不做任何操作。投影字典中的 `StreamChannel` 会由多路复用器自动关闭或标记失败，所以大多数转换器无需实现 `finalize` 或 `fail`。

需要执行异步工作的转换器，可以通过下列任一方式使用异步路径：

1. 重写 `aprocess`，必要时也重写 `afinalize` 或 `afail`。
2. 在同步的 `process` 中调用 `self.schedule(coro)`。
3. 显式设置 `requires_async = True`。

多路复用器会在注册时识别这些情况。它们只适用于 `astream()`，在同步 `stream()` 中使用会抛出异常。

如果当前异步工作必须结束后才能把事件交给下一个转换器，例如就地修改 `event` 以遮盖个人身份信息，请使用 `aprocess`。如果异步工作可独立执行，且结果会进入独立投影，例如异步内容审核打分、费用查询或外部追踪，请使用 `schedule()`。

## 签名 {#signature}

```python
StreamTransformer(
    self,
    scope: tuple[str, ...] = (),
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `scope` | `tuple[str, ...]` | 否 | 所属多路复用器的命名空间元组。根命名空间为 `()`。`StreamMux` 调用 `factory(scope)` 构建转换器时，工厂会收到该元组（默认值：`()`）。 |

## 继承 {#extends}

- `ABC`

## 构造函数 {#constructors}

```python
__init__(
    self,
    scope: tuple[str, ...] = (),
) -> None
```

| 名称 | 类型 |
|------|------|
| `scope` | `tuple[str, ...]` |


## 属性 {#properties}

- `requires_async`
- `supports_sync`
- `required_stream_modes`
- `before_builtins`
- `scope`

## 方法 {#methods}

- [`init()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/init)
- [`process()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/process)
- [`aprocess()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/aprocess)
- [`finalize()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/finalize)
- [`afinalize()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/afinalize)
- [`fail()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/fail)
- [`afail()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/afail)
- [`schedule()`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer/schedule)
