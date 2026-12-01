---
source: https://reference.langchain.com/python/langgraph/pregel/_write/ChannelWrite/get_static_writes
title: get_static_writes
kind: method
descriptionZh: 取出写入器为静态分析声明的条件写入。
qualifiedName: langgraph.pregel._write.ChannelWrite.get_static_writes
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_write.py#L136
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

取出写入器为静态分析声明的条件写入。

## 签名 {#signature}

```python
def get_static_writes(
    runnable: Runnable,
) -> Sequence[tuple[str, Any, str | None]] | None: ...
```

## 参数 {#parameters}

- `runnable`：要检查的写入器。

## 返回值 {#returns}

各条声明由通道名、值和可选标签组成；未声明时返回 `None`。
