---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/with_config
title: with_config
kind: method
descriptionZh: 返回使用更新后配置的图副本，不修改当前图实例。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.with_config
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L26
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回使用更新后配置的图副本，不修改当前图实例。

## 签名 {#signature}

```python
def with_config(
    self, config: RunnableConfig | None = None, **kwargs: Any
) -> Self: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：与当前图默认配置合并的配置。
- <span id="kwargs"></span>`**kwargs`：参与同一次配置合并的其他关键字参数。

## 返回值 {#returns}

使用合并后配置的新图实例。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`with_config()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/with_config) 了解其具体行为。
