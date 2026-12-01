---
source: https://reference.langchain.com/python/langgraph/pregel/_io/map_input
title: map_input
kind: function
descriptionZh: 把输入片段转换为待处理的通道写入。
qualifiedName: langgraph.pregel._io.map_input
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L81
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把输入片段转换为待处理的通道写入。

## 签名 {#signature}

```python
def map_input(
    input_channels: str | Sequence[str],
    chunk: dict[str, Any] | Any | None,
) -> Iterator[tuple[str, Any]]: ...
```

## 参数 {#parameters}

- `input_channels`：输入通道名或通道名序列。
- `chunk`：输入片段。单一通道可接收任意非 `None` 值；多通道时须传入字典。

## 返回值 {#returns}

逐项产出 `(通道名, 值)`。多个输入通道时，忽略未配置的键并记录警告；`None` 不产生任何写入。

## 异常 {#raises}

指定通道名序列但提供的非空输入不是字典时，引发 `TypeError`。
