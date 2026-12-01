---
source: https://reference.langchain.com/python/langgraph/pregel/_io/read_channel
title: read_channel
kind: function
descriptionZh: 读取指定通道当前保存的值。
qualifiedName: langgraph.pregel._io.read_channel
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L23
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

读取指定通道当前保存的值。

## 签名 {#signature}

```python
def read_channel(
    channels: Mapping[str, BaseChannel],
    chan: str,
    *,
    catch: bool = True,
) -> Any: ...
```

## 参数 {#parameters}

- `channels`：按名称索引的通道映射。
- `chan`：要读取的通道名。
- `catch`：是否捕获 `EmptyChannelError`，默认为 `True`。

## 返回值 {#returns}

通道值；启用 `catch` 时，空通道返回 `None`。

## 异常 {#raises}

通道为空且 `catch=False` 时引发 `EmptyChannelError`；找不到通道名时引发 `KeyError`。
