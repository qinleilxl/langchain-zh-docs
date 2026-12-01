---
source: https://reference.langchain.com/python/langgraph.store/base/BaseStore/alist_namespaces
title: alist_namespaces
kind: method
descriptionZh: 异步列出并筛选存储中的命名空间。
qualifiedName: langgraph.store.base.BaseStore.alist_namespaces
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L1253
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

异步列出并筛选存储中的命名空间。

## 签名 {#signature}

```python
async alist_namespaces(
    self,
    *,
    prefix: NamespacePath | None = None,
    suffix: NamespacePath | None = None,
    max_depth: int | None = None,
    limit: int = 100,
    offset: int = 0,
) -> list[tuple[str, ...]]
```

可用来查看数据组织方式，找到特定分组，或浏览命名空间层级。

## 参数 {#parameters}

- <span id="prefix"></span>`prefix`（`NamespacePath | None`）：仅保留以此路径开头的命名空间。
- <span id="suffix"></span>`suffix`（`NamespacePath | None`）：仅保留以此路径结尾的命名空间。
- <span id="max_depth"></span>`max_depth`（`int | None`）：返回路径的最大层级深度，更深的路径会截断到该深度。
- <span id="limit"></span>`limit`（`int`）：最多返回的结果数。
- <span id="offset"></span>`offset`（`int`）：返回结果前跳过的数量，用于分页。

## 示例 {#examples}

设定 `max_depth=3` 后，返回的路径最多有三级。

```python
# Given the following namespaces:
# ("a", "b", "c")
# ("a", "b", "d", "e")
# ("a", "b", "d", "i")
# ("a", "b", "f")
# ("a", "c", "f")

await store.alist_namespaces(prefix=("a", "b"), max_depth=3)
# Returns: [("a", "b", "c"), ("a", "b", "d"), ("a", "b", "f")]
```

## 返回值 {#returns}

`list[tuple[str, ...]]`：返回符合筛选条件的命名空间元组列表。每个路径最多包含 `max_depth` 层。
