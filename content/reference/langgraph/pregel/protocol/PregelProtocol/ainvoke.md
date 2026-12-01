---
source: https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步运行图一次，收集一个输入在指定配置下产生的结果。
qualifiedName: langgraph.pregel.protocol.PregelProtocol.ainvoke
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py#L259
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

异步运行图一次，收集一个输入在指定配置下产生的结果。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    version: Literal["v1", "v2"] = "v1",
) -> dict[str, Any] | Any: ...
```

## 类型重载 {#overloads}

以下重载按版本或输出模式区分返回类型。

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    version: Literal["v2"],
) -> GraphOutput[OutputT]: ...
```

```python
async def ainvoke(
    self,
    input: InputT | Command | None,
    config: RunnableConfig | None = None,
    *,
    context: ContextT | None = None,
    interrupt_before: All | Sequence[str] | None = None,
    interrupt_after: All | Sequence[str] | None = None,
    version: Literal["v1"] = ...,
) -> dict[str, Any] | Any: ...
```

## 参数 {#parameters}

- <span id="input"></span>`input`：图的输入。可以是字典、其他受支持的输入值、用于恢复执行的 `Command` 或 `None`。
- <span id="config"></span>`config`：本次图运行使用的 `RunnableConfig`。
- <span id="context"></span>`context`：供本次运行使用的静态上下文；自 0.6.0 起可用。
- <span id="interrupt_before"></span>`interrupt_before`：指定在执行哪些节点前中断；传入 `None` 时沿用图的配置。
- <span id="interrupt_after"></span>`interrupt_after`：指定在执行哪些节点后中断；传入 `None` 时沿用图的配置。
- <span id="version"></span>`version`：返回格式版本，默认为 `"v1"`。

## 返回值 {#returns}

版本为 `"v2"` 时返回 `GraphOutput`；`"v1"` 返回具体实现定义的输出。

## 说明 {#description}

这是抽象方法。参见本地运行时的 [`ainvoke()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/ainvoke) 了解其具体行为。
