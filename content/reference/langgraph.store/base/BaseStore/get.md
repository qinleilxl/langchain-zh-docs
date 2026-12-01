---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore/get
title: get
kind: method
descriptionZh: 读取一个存储条目。
qualifiedName: langgraph.store.base.BaseStore.get
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L756
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

读取一个存储条目。

## 签名 {#signature}

```python
get(
    self,
    namespace: tuple[str, ...],
    key: str,
    *,
    refresh_ttl: bool | None = None,
) -> Item | None
```

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`（`tuple[str, ...]`）：此条目的分层命名空间，由字符串元组表示，例如 `("documents", "user123")`。
- <span id="key"></span>`key`（`str`）：命名空间内的唯一标识，与命名空间共同确定条目的完整访问路径。
- <span id="refresh_ttl"></span>`refresh_ttl`（`bool | None`）：是否刷新返回条目的生存时间。条目未设置 TTL 时忽略；使用 `None` 时沿用存储的配置。

## 返回值 {#returns}

`Item | None`：返回读取到的条目；未找到时为 `None`。
