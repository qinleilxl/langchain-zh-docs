---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/prepare
title: prepare
kind: method
descriptionZh: 合并运行配置，解析嵌套的动态组件并返回准备好的组件和配置。
qualifiedName: langchain_core.runnables.configurable.DynamicRunnable.prepare
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L119
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为调用准备 `Runnable`。

## 签名 {#signature}

```python
def prepare(self, config: RunnableConfig | None=None) -> tuple[Runnable[Input, Output], RunnableConfig]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要使用的运行配置。 默认值：`None`。 |

## 返回值 {#returns}

`tuple[Runnable[Input, Output], RunnableConfig]`

准备好的 `Runnable` 及其对应配置。
