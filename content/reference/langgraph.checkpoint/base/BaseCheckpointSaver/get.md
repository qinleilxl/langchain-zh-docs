---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/get
title: get
kind: method
descriptionZh: 根据配置读取检查点。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.get
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L250
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据配置读取检查点。

## 签名 {#signature}

```python
get(self, config: RunnableConfig) -> Checkpoint | None
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：标识要读取的检查点的运行配置。

## 返回值 {#returns}

`Checkpoint | None`：返回读取到的检查点；未找到时返回 `None`。
