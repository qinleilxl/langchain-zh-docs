---
source: https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config
title: ensure_config
kind: function
descriptionZh: 将配置规范化为字典，并补上默认值。
qualifiedName: langchain_core.runnables.config.ensure_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L255
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将配置规范化为字典，并补上默认值。

## 签名 {#signature}

```python
def ensure_config(config: RunnableConfig | None=None) -> RunnableConfig:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要规范化的配置。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableConfig`

规范化后的配置。

默认填充标签、元数据、回调、递归限制及可配置字段映射。它还会合并当前上下文中的配置及显式传入的配置。没有实际值的可选键不会一律填充。
