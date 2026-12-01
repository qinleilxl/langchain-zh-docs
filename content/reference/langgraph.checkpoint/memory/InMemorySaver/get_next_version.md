---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_next_version
title: get_next_version
kind: method
descriptionZh: 为内存保存器生成下一通道版本字符串。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.get_next_version
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L622
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为内存保存器生成下一通道版本字符串。

递增版本数字部分并附加随机小数后缀。排序依赖固定宽度的数字部分。

## 签名 {#signature}

```python
get_next_version(self, current: str | None, channel: None) -> str
```

## 参数 {#parameters}

- `current`（`str | None`）：当前版本标识；如果此前没有版本，可传入 `None`。
- `channel`（`None`）：为向后兼容而保留的已弃用参数。

## 返回值 {#returns}

`str`：返回下一个版本标识，必须大于当前版本。
