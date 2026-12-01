---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry
title: ChannelWriteTupleEntry
kind: class
descriptionZh: 从一个输入生成零项或多项通道写入的配置。
qualifiedName: langgraph.pregel._write.ChannelWriteTupleEntry
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L37
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

从一个输入生成零项或多项通道写入的配置。

这是一个 `NamedTuple`。静态写入声明只供图结构分析使用，与实际产生的写入条目分开。

## 签名 {#signature}

```python
class ChannelWriteTupleEntry(NamedTuple): ...
```

## 继承关系 {#extends}

`NamedTuple`。

## 构造函数 {#constructors}

```python
def __init__(
    self,
    mapper: Callable[[Any], Sequence[tuple[str, Any]] | None],
    value: Any = PASSTHROUGH,
    static: Sequence[tuple[str, Any, str | None]] | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `mapper`：把值转换为 `(通道名, 值)` 元组序列的函数。返回 `None` 或空序列时不产生写入。
- `value`：传给转换函数的值。作为 Runnable 执行时，`PASSTHROUGH` 表示使用传入写入器的输入。
- `static`：供静态分析使用的可选写入声明。每项包含通道名、值和可选标签；实际写入由 `mapper` 的返回值决定。

## 属性 {#properties}

- <span id="member-mapper-0"></span>[`mapper`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry/mapper)：把值转换为 `(通道名, 值)` 元组序列的函数。
- <span id="member-value-1"></span>[`value`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry/value)：传给转换函数的值。
- <span id="member-static-2"></span>[`static`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteTupleEntry/static)：供静态分析使用的可选写入声明。
