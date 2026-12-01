---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/input_schema
title: input_schema
kind: attribute
descriptionZh: 决定节点读入哪些状态字段的输入模式。
qualifiedName: langgraph.graph._node.StateNodeSpec.input_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L94
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

节点的输入模式。编译时用它确定要读取的通道；视模式类型而定，也会把通道中的值转换成节点所需的输入对象。

## 定义 {#signature}

```python
input_schema: type[NodeInputT]
```
