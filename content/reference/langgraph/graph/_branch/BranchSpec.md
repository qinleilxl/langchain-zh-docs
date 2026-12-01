---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec
title: BranchSpec
kind: class
descriptionZh: 保存条件分支的路由逻辑、目标映射和输入模式。
qualifiedName: langgraph.graph._branch.BranchSpec
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L83
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

条件分支的配置，采用 `NamedTuple` 表示。`StateGraph.add_conditional_edges()` 会为每条条件边创建一个 `BranchSpec`。

路由函数 `path` 决定接下来运行哪些节点。若设置了 `ends`，分支会先把路由结果映射到节点名；否则，路由结果本身就是节点名或 `Send`。

## 签名 {#signature}

```python
BranchSpec(
    path: Runnable[Any, Hashable | list[Hashable]],
    ends: dict[Hashable, str] | None,
    input_schema: type[Any] | None = None,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/path)：`Runnable[Any, Hashable | list[Hashable]]`。执行条件分支时用来选择目标的 Runnable。
- <span id="member-ends-1"></span>[`ends`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/ends)：`dict[Hashable, str] | None`。将条件分支的路由结果映射为实际节点名。
- <span id="member-input_schema-2"></span>[`input_schema`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/input_schema)：`type[Any] | None = None`。条件分支路由函数使用的输入模式。

## 方法 {#methods}

- <span id="member-from_path-0"></span>[`from_path()`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/from_path)：根据路由 Runnable、目标映射和可选的输入模式创建分支。
- <span id="member-run-1"></span>[`run()`](https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/run)：生成同时支持同步与异步调用的分支 Runnable。
