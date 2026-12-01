---
source: https://reference.langchain.com/python/langgraph/pregel/_read/READ_TYPE
title: READ_TYPE
kind: alias
descriptionZh: 运行配置中通道读取回调的类型。
qualifiedName: langgraph.pregel._read.READ_TYPE
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L21
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

运行配置中通道读取回调的类型。

## 签名 {#signature}

```python
READ_TYPE = Callable[[str | Sequence[str], bool], Any | dict[str, Any]]
```

## 说明 {#notes}

回调接收一个通道名或通道名序列，以及是否计入当前任务写入的标志；返回单个值或通道值字典。
