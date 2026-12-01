---
source: https://reference.langchain.com/python/langgraph/pregel/_io/map_output_values
title: map_output_values
kind: function
descriptionZh: 在选定的输出通道发生写入时产出当前通道值。
qualifiedName: langgraph.pregel._io.map_output_values
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L100
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

在选定的输出通道发生写入时产出当前通道值。

## 签名 {#signature}

```python
def map_output_values(
    output_channels: str | Sequence[str],
    pending_writes: Literal[True] | Sequence[tuple[str, Any]],
    channels: Mapping[str, BaseChannel],
) -> Iterator[dict[str, Any] | Any]: ...
```

## 参数 {#parameters}

- `output_channels`：输出通道名或通道名序列。
- `pending_writes`：待处理的通道写入。传入 `True` 可跳过写入检查，直接读取。
- `channels`：按名称索引的通道映射。

## 返回值 {#returns}

写入涉及任一选定通道时产出一个片段，包含单一通道的值或所选通道的值字典；否则不产出片段。
