---
source: https://reference.langchain.com/python/langchain-core/runnables/graph_png/PngDrawer/get_node_label
title: get_node_label
kind: method
descriptionZh: 返回绘制一个节点时应使用的标签。
qualifiedName: langchain_core.runnables.graph_png.PngDrawer.get_node_label
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph_png.py#L54
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回绘制一个节点时应使用的标签。

## 签名 {#signature}

```python
def get_node_label(self, label: str) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="label"></span>`label` | `str` | 是 | 原本使用的标签。 |

## 返回值 {#returns}

`str`

替换后使用的标签。
