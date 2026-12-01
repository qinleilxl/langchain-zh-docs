---
source: https://reference.langchain.com/python/langgraph/types/Command
title: Command
kind: class
descriptionZh: 更新图状态、恢复中断或指定后续节点。
qualifiedName: langgraph.types.Command
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L842
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

一个或多个命令，用于更新图的状态并向节点发送消息。

## 签名 {#signature}

```python
Command(
    self,
    *,
    graph: str | None = None,
    update: Any | None = None,
    resume: dict[str, Any] | Any | None = None,
    goto: Send | Sequence[Send | N] | N = (),
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `graph` | `str \| None` | 否 | 要接收命令的图。可用值：`None` 表示当前图，`Command.PARENT` 表示最近一层父图（默认值：`None`）。 |
| `update` | `Any \| None` | 否 | 要应用到图状态的更新（默认值：`None`）。 |
| `resume` | `dict[str, Any] \| Any \| None` | 否 | 恢复执行时传给中断的值，与 [`interrupt()`](https://reference.langchain.com/python/langgraph/types/interrupt) 一起使用。可以传入从中断 ID 到恢复值的映射，也可以传入单个值来恢复下一个中断（默认值：`None`）。 |
| `goto` | `Send \| Sequence[Send \| N] \| N` | 否 | 指定接下来执行哪些节点。可传入指定 `graph` 中的单个节点名或一组节点名，也可传入单个 `Send` 或一组 `Send`，用给定输入执行对应节点（默认值：`()`）。 |

## 继承 {#extends}

- `Generic[N]`
- `ToolOutputMixin`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    graph: str | None = None,
    update: Any | None = None,
    resume: dict[str, Any] | Any | None = None,
    goto: Send | Sequence[Send | N] | N = (),
) -> None
```

| 名称 | 类型 |
|------|------|
| `graph` | `str \| None` |
| `update` | `Any \| None` |
| `resume` | `dict[str, Any] \| Any \| None` |
| `goto` | `Send \| Sequence[Send \| N] \| N` |


## 属性 {#properties}

- `graph`
- `update`
- `resume`
- `goto`
- `PARENT`
