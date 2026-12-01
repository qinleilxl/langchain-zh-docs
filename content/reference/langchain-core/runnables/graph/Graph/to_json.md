---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Graph/to_json
title: to_json
kind: method
descriptionZh: 将图转换为可序列化为 JSON 的格式。
qualifiedName: langchain_core.runnables.graph.Graph.to_json
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L269
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将图转换为可序列化为 JSON 的格式。

## 签名 {#signature}

```python
def to_json(self, *, with_schemas: bool=False) -> dict[str, list[dict[str, Any]]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="with_schemas"></span>`with_schemas` | `bool` | 否 | 如果节点数据为 Pydantic 模型，是否同时包含其模式。 默认值：`False`。 |

## 返回值 {#returns}

`dict[str, list[dict[str, Any]]]`

包含图中节点和边的字典。
