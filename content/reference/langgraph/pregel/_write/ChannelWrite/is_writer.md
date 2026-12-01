---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite/is_writer
title: is_writer
kind: method
descriptionZh: 判断 Runnable 是不是通道写入器。
qualifiedName: langgraph.pregel._write.ChannelWrite.is_writer
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L128
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

判断 Runnable 是不是通道写入器。

## 签名 {#signature}

```python
def is_writer(runnable: Runnable) -> bool: ...
```

## 参数 {#parameters}

- `runnable`：待检查的 Runnable。

## 返回值 {#returns}

若该对象是 `ChannelWrite` 实例或已经注册为写入器，则返回 `True`。
