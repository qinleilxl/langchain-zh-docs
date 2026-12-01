---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/run
title: run
kind: method
descriptionZh: 生成同时支持同步与异步调用的分支 Runnable。
qualifiedName: langgraph.graph._branch.BranchSpec.run
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L122
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

构造并注册一个带写入器的 `RunnableCallable`，供运行时执行分支。它调用 `path` 得到路由结果，再根据 `ends`（如有）解析目标，最后交给 `writer` 写入。

## 签名 {#signature}

```python
run(
    self,
    writer: _Writer,
    reader: Callable[[RunnableConfig], Any] | None = None,
) -> RunnableCallable
```

## 参数 {#parameters}

- <span id="writer"></span>`writer`（`_Writer`）：将目标节点名或 `Send` 对象转换为运行时写入任务的回调。
- <span id="reader"></span>`reader`（`Callable[[RunnableConfig], Any] | None`）：可选的状态读取函数，根据当前 `RunnableConfig` 读取状态。未提供时直接用传入的输入执行路由。 默认值为 `None`。

## 返回值 {#returns}

可在同步或异步执行中使用的分支 `RunnableCallable`。
