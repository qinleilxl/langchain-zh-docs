---
source: https://reference.langchain.com/python/langgraph.store/base/NamespaceMatchType
title: NamespaceMatchType
kind: alias
descriptionZh: 指定如何匹配命名空间路径。
qualifiedName: langgraph.store.base.NamespaceMatchType
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L324
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

指定如何匹配命名空间路径。

- `"prefix"`：从命名空间路径的开头匹配。
- `"suffix"`：从命名空间路径的末尾匹配。

## 定义 {#signature}

```python
NamespaceMatchType = Literal["prefix", "suffix"]
```

[`MatchCondition.match_type`](https://reference.langchain.com/python/langgraph.store/base/MatchCondition/match_type) 使用此类型。
