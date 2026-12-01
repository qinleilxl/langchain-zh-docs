---
source: https://reference.langchain.com/python/langchain-core/runnables/config/merge_configs
title: merge_configs
kind: function
descriptionZh: 将多份配置合并为一份配置。
qualifiedName: langchain_core.runnables.config.merge_configs
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L431
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将多份配置合并为一份配置。

## 签名 {#signature}

```python
def merge_configs(*configs: RunnableConfig | None) -> RunnableConfig:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="configs"></span>`*configs` | `RunnableConfig \| None` | 否 | 要合并的配置。 |

## 返回值 {#returns}

`RunnableConfig`

合并后的配置。
