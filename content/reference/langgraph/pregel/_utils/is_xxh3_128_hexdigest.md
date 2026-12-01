---
source: https://reference.langchain.com/python/langgraph/pregel/_utils/is_xxh3_128_hexdigest
title: is_xxh3_128_hexdigest
kind: function
descriptionZh: 判断字符串是否符合 xxh3_128_hexdigest 的格式。
qualifiedName: langgraph.pregel._utils.is_xxh3_128_hexdigest
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_utils.py#L219
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

判断字符串是否符合 `xxh3_128_hexdigest` 的格式。

## 签名 {#signature}

```python
def is_xxh3_128_hexdigest(value: str) -> bool: ...
```

## 参数 {#parameters}

- `value`：要检查的字符串。

## 返回值 {#returns}

恰为 32 个小写十六进制字符时返回 `True`，否则返回 `False`。只检查外形，不计算或校验散列。
