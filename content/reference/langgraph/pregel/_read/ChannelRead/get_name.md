---
source: https://reference.langchain.com/python/langgraph/pregel/_read/ChannelRead/get_name
title: get_name
kind: method
descriptionZh: 返回通道读取器的 Runnable 名称。
qualifiedName: langgraph.pregel._read.ChannelRead.get_name
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L54
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回通道读取器的 Runnable 名称。

## 签名 {#signature}

```python
def get_name(self, suffix: str | None = None, *, name: str | None = None) -> str: ...
```

## 参数 {#parameters}

- `suffix`：可追加到名称末尾的后缀。
- `name`：显式指定的名称。未指定时使用根据通道或写入目标生成的名称。

## 返回值 {#returns}

Runnable 的显示名称。

## 说明 {#notes}

默认生成 `ChannelRead<通道名>`；多个通道名以逗号分隔。
