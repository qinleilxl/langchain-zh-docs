---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/copy
title: copy
kind: method
descriptionZh: 按当前实例的构造配置创建同类型的图实例，并应用指定的覆盖值。
qualifiedName: langgraph.pregel.main.Pregel.copy
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1000
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

按当前实例的构造配置创建同类型的图实例，并应用指定的覆盖值。

## 签名 {#signature}

```python
def copy(self, update: dict[str, Any] | None = None) -> Self: ...
```

## 参数 {#parameters}

- <span id="update"></span>`update`：用于覆盖构造配置的键值映射。

## 返回值 {#returns}

新的图实例。这不是对节点、通道等所有对象的递归深拷贝。
