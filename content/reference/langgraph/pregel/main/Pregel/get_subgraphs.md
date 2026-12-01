---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_subgraphs
title: get_subgraphs
kind: method
descriptionZh: 遍历图中的子图。
qualifiedName: langgraph.pregel.main.Pregel.get_subgraphs
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1154
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

遍历图中的子图。

## 签名 {#signature}

```python
def get_subgraphs(
    self, *, namespace: str | None = None, recurse: bool = False
) -> Iterator[tuple[str, PregelProtocol]]: ...
```

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`：只产出命名空间完全匹配的子图，例如 `parent|child`，不包含任务 ID。查找嵌套命名空间需设置 `recurse=True`。
- <span id="recurse"></span>`recurse`：是否继续遍历嵌套子图。默认 `False`，只返回直接子图。

## 返回值 {#returns}

逐项产出 `(namespace, subgraph)` 对。
