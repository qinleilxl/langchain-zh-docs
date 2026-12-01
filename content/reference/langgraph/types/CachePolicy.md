---
source: https://reference.langchain.com/python/langgraph/types/CachePolicy
title: CachePolicy
kind: class
descriptionZh: 配置节点执行结果的缓存。
qualifiedName: langgraph.types.CachePolicy
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L530
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

配置节点缓存。

## 签名 {#signature}

```python
CachePolicy(
    self,
    *,
    key_func: KeyFuncT = default_cache_key,
    ttl: int | None = None,
)
```

## 继承 {#extends}

- `Generic[KeyFuncT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    key_func: KeyFuncT = default_cache_key,
    ttl: int | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `key_func` | `KeyFuncT` |
| `ttl` | `int \| None` |


## 属性 {#properties}

- `key_func`
- `ttl`
