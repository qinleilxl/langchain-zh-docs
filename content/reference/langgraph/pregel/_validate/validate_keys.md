---
source: https://reference.langchain.com/python/langgraph/pregel/_validate/validate_keys
title: validate_keys
kind: function
descriptionZh: 确认指定的所有键都存在于通道映射中。
qualifiedName: langgraph.pregel._validate.validate_keys
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_validate.py#L110
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

确认指定的所有键都存在于通道映射中。

## 签名 {#signature}

```python
def validate_keys(
    keys: str | Sequence[str] | None,
    channels: Mapping[str, Any],
) -> None: ...
```

## 参数 {#parameters}

- `keys`：单个通道名、通道名序列或 `None`；传入 `None` 时不做检查。
- `channels`：用于检查键的通道映射。

## 异常 {#raises}

有键不存在时引发 `ValueError`。
