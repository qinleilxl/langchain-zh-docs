---
source: https://reference.langchain.com/python/langgraph/pregel/_io/read_channels
title: read_channels
kind: function
descriptionZh: 读取单个通道或一组通道的值。
qualifiedName: langgraph.pregel._io.read_channels
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L38
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

读取单个通道或一组通道的值。

## 签名 {#signature}

```python
def read_channels(
    channels: Mapping[str, BaseChannel],
    select: Sequence[str] | str,
    *,
    skip_empty: bool = True,
) -> dict[str, Any] | Any: ...
```

## 参数 {#parameters}

- `channels`：按名称索引的通道映射。
- `select`：单个通道名或通道名序列。
- `skip_empty`：读取一组通道时是否省略空通道；默认省略。

## 返回值 {#returns}

指定单个名称时返回它的值，空通道返回 `None`。指定名称序列时返回通道值字典；关闭 `skip_empty` 后，空通道以 `None` 记入字典。

## 异常 {#raises}

找不到指定的通道时引发 `KeyError`。
