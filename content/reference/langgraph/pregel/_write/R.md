---
source: https://reference.langchain.com/python/langgraph/pregel/_write/R
title: R
kind: property
descriptionZh: 以 Runnable 为上界的类型变量。
qualifiedName: langgraph.pregel._write.R
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L20
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

以 `Runnable` 为上界的类型变量。

## 签名 {#signature}

```python
R = TypeVar("R", bound=Runnable)
```

## 说明 {#notes}

`register_writer()` 使用它保留入参 Runnable 的具体类型。
