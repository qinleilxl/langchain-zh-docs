---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/node_data_json
title: node_data_json
kind: function
descriptionZh: 将节点的数据转换为可序列化为 JSON 的格式。
qualifiedName: langchain_core.runnables.graph.node_data_json
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L202
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将节点的数据转换为可序列化为 JSON 的格式。

## 签名 {#signature}

```python
def node_data_json(node: Node, *, with_schemas: bool=False) -> dict[str, str | dict[str, Any]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `Node` | 是 | 要转换的 `Node` 对象。 |
| <span id="with_schemas"></span>`with_schemas` | `bool` | 否 | 如果数据是 Pydantic 模型，是否包含该模型的模式。 默认值：`False`。 |

## 返回值 {#returns}

`dict[str, str | dict[str, Any]]`

包含数据类型和数据本身的字典。
