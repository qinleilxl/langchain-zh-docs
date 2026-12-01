---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry
title: ChannelWriteEntry
kind: class
descriptionZh: 向单个通道写入一项值的配置。
qualifiedName: langgraph.pregel._write.ChannelWriteEntry
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L26
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

向单个通道写入一项值的配置。

这是一个 `NamedTuple`，可在写入前转换值，也可选择跳过 `None`。

## 签名 {#signature}

```python
class ChannelWriteEntry(NamedTuple): ...
```

## 继承关系 {#extends}

`NamedTuple`。

## 构造函数 {#constructors}

```python
def __init__(
    self,
    channel: str,
    value: Any = PASSTHROUGH,
    skip_none: bool = False,
    mapper: Callable | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `channel`：要写入的目标通道名。
- `value`：要写入的值。作为 Runnable 执行时，`PASSTHROUGH` 表示使用传入写入器的输入。
- `skip_none`：是否在待写入的值为 `None` 时跳过该条目。如果设置了 `mapper`，判断依据是转换后的值。
- `mapper`：可选的转换函数；在检查要不要跳过并提交写入前，先用它处理该值。

## 属性 {#properties}

- <span id="member-channel-0"></span>[`channel`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry/channel)：要写入的目标通道名。
- <span id="member-value-1"></span>[`value`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry/value)：要写入的值。
- <span id="member-skip_none-2"></span>[`skip_none`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry/skip_none)：是否在待写入的值为 `None` 时跳过该条目。
- <span id="member-mapper-3"></span>[`mapper`](https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWriteEntry/mapper)：可选的转换函数；在检查要不要跳过并提交写入前，先用它处理该值。
