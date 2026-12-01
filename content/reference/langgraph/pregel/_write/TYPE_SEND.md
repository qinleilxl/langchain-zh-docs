---
source: https://reference.langchain.com/python/langgraph/pregel/_write/TYPE_SEND
title: TYPE_SEND
kind: alias
descriptionZh: 运行配置中写入回调的类型。
qualifiedName: langgraph.pregel._write.TYPE_SEND
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L19
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

运行配置中写入回调的类型。

## 签名 {#signature}

```python
TYPE_SEND = Callable[[Sequence[tuple[str, Any]]], None]
```

## 说明 {#notes}

接收由 `(通道名, 值)` 元组组成的序列，无返回值。
