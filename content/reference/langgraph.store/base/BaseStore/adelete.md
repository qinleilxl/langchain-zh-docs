---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore/adelete
title: adelete
kind: method
descriptionZh: 异步删除一个存储条目。
qualifiedName: langgraph.store.base.BaseStore.adelete
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L1239
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步删除一个存储条目。

## 签名 {#signature}

```python
async adelete(self, namespace: tuple[str, ...], key: str) -> None
```

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`（`tuple[str, ...]`）：此条目的分层命名空间，由字符串元组表示，例如 `("documents", "user123")`。
- <span id="key"></span>`key`（`str`）：命名空间内的唯一标识，与命名空间共同确定条目的完整访问路径。
