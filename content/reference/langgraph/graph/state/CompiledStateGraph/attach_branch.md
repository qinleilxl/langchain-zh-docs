---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_branch
title: attach_branch
kind: method
descriptionZh: 在编译后的状态图中接入条件分支。
qualifiedName: langgraph.graph.state.CompiledStateGraph.attach_branch
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1581
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

将条件分支的写入器接到起始节点上。分支返回节点名时，对相应的触发通道写入；返回 `Send` 时，保留消息及其携带的状态。普通路由结果 `END` 不会触发后续节点。

## 签名 {#signature}

```python
attach_branch(
    self, start: str, name: str, branch: BranchSpec, *, with_reader: bool = True
) -> None
```

## 参数 {#parameters}

- <span id="start"></span>`start`（`str`）：条件分支的起始节点名。
- <span id="name"></span>`name`（`str`）：分支名；此版本保留该参数，但写入器不读取它。
- <span id="branch"></span>`branch`（`BranchSpec`）：要接入的 `BranchSpec`。
- <span id="with_reader"></span>`with_reader`（`bool`）：是否为分支提供状态读取器。默认为 `True`，此时按分支或节点的输入模式读取最新状态通道；设为 `False` 时使用传给分支的输入。

## 返回值 {#returns}

返回 `None`。
