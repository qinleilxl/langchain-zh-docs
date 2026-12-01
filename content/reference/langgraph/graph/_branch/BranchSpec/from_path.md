---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/from_path
title: from_path
kind: method
descriptionZh: 根据路由 Runnable、目标映射和可选的输入模式创建分支。
qualifiedName: langgraph.graph._branch.BranchSpec.from_path
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L88
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

从一个路由 `Runnable` 构造 `BranchSpec`。若给出字典，则复制该映射；若给出节点名列表，则将每个名字映射到自身。

未提供映射时，如果能从路由函数的返回类型注解读出 `Literal` 的候选值，也会为这些值建立映射；否则保留 `ends=None`。

## 签名 {#signature}

```python
@classmethod
from_path(
    cls,
    path: Runnable[Any, Hashable | list[Hashable]],
    path_map: dict[Hashable, str] | list[str] | None,
    infer_schema: bool = False,
) -> BranchSpec
```

## 参数 {#parameters}

- <span id="path"></span>`path`（`Runnable[Any, Hashable | list[Hashable]]`）：决定运行哪些目标节点的 `Runnable`。
- <span id="path_map"></span>`path_map`（`dict[Hashable, str] | list[str] | None`）：路由结果到节点名的字典，或可作为路由结果使用的节点名列表。也可以传入 `None`，不提供显式映射。
- <span id="infer_schema"></span>`infer_schema`（`bool`）：是否根据路由函数的类型注解推断输入模式；默认不推断。

## 返回值 {#returns}

包含 `path`、目标映射和可选输入模式的 `BranchSpec`。
