---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/prefix_config_spec
title: prefix_config_spec
kind: function
descriptionZh: 为 `ConfigurableFieldSpec` 的标识符添加前缀。
qualifiedName: langchain_core.runnables.configurable.prefix_config_spec
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L640
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `ConfigurableFieldSpec` 的标识符添加前缀。

在一个 `RunnableConfigurableAlternatives` 用作另一 `RunnableConfigurableAlternatives` 的 `ConfigurableField` 时，此函数很有用。

## 签名 {#signature}

```python
def prefix_config_spec(spec: ConfigurableFieldSpec, prefix: str) -> ConfigurableFieldSpec:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="spec"></span>`spec` | `ConfigurableFieldSpec` | 是 | 要添加前缀的 `ConfigurableFieldSpec`。 |
| <span id="prefix"></span>`prefix` | `str` | 是 | 要添加的前缀。 |

## 返回值 {#returns}

`ConfigurableFieldSpec`

添加了前缀的 `ConfigurableFieldSpec`。
