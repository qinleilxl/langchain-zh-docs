---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel/get_graph
title: get_graph
kind: method
descriptionZh: 获取此 `Runnable` 的图表示。
qualifiedName: langchain_core.runnables.base.RunnableParallel.get_graph
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4110
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取此 `Runnable` 的图表示。

## 签名 {#signature}

```python
def get_graph(self, config: RunnableConfig | None=None) -> Graph:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要使用的配置。 默认值：`None`。 |

## 返回值 {#returns}

`Graph`

此 `Runnable` 的图表示。

## 异常 {#raises}

如果某个 `Runnable` 没有起始节点或终止节点，会抛出 `ValueError`。
