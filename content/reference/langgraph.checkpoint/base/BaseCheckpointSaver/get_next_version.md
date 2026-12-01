---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get_next_version
title: get_next_version
kind: method
descriptionZh: 生成通道的下一个版本标识。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.get_next_version
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L721
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

生成通道的下一个版本标识。

默认实现从整数 `1` 开始，后续版本递增 `1`。实现子类时，也可用 `str`、`int` 或 `float`，但版本必须单调递增。默认实现不处理字符串版本。

## 签名 {#signature}

```python
get_next_version(self, current: V | None, channel: None) -> V
```

## 参数 {#parameters}

- <span id="current"></span>`current`（`V | None`）：当前版本标识；如果此前没有版本，可传入 `None`。
- <span id="channel"></span>`channel`（`None`）：为向后兼容而保留的已弃用参数。

## 返回值 {#returns}

`V`：返回下一个版本标识，必须大于当前版本。
