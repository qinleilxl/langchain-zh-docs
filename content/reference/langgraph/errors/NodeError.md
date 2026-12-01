---
source: https://reference.langchain.com/python/langgraph/errors/NodeError
title: NodeError
kind: class
descriptionZh: 传给节点错误处理函数的失败上下文。
qualifiedName: langgraph.errors.NodeError
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/errors.py#L190
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

传给节点级错误处理函数的失败上下文。

为通过 `StateGraph.add_node(..., error_handler=...)` 注册的处理函数添加一个标注为 `NodeError` 的参数，即可注入该上下文：

```python
def handler(state: State, error: NodeError) -> Command:
    return Command(update={"status": f"recovered from {error.node}: {error.error}"})
```

## 签名 {#signature}

```python
NodeError(
    self,
    node: str,
    error: BaseException,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    node: str,
    error: BaseException,
) -> None
```

| 名称 | 类型 |
|------|------|
| `node` | `str` |
| `error` | `BaseException` |


## 属性 {#properties}

- `node`
- `error`
