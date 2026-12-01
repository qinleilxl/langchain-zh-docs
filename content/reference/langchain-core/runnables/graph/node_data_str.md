---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/node_data_str
title: node_data_str
kind: function
descriptionZh: 将节点的数据转换为字符串。
qualifiedName: langchain_core.runnables.graph.node_data_str
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L183
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将节点的数据转换为字符串。

## 签名 {#signature}

```python
def node_data_str(id: str, data: TypeBaseModel | RunnableType[Any, Any] | None) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="id"></span>`id` | `str` | 是 | 节点的标识符。 |
| <span id="data"></span>`data` | `TypeBaseModel \| RunnableType[Any, Any] \| None` | 是 | 节点所包含的数据。 |

## 返回值 {#returns}

`str`

数据的字符串表示形式。
