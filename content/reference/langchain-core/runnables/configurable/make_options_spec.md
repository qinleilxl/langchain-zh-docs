---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/make_options_spec
title: make_options_spec
kind: function
descriptionZh: 构造选项规范。
qualifiedName: langchain_core.runnables.configurable.make_options_spec
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L669
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

构造选项规范。

为 `ConfigurableFieldSingleOption` 或 `ConfigurableFieldMultiOption` 创建 `ConfigurableFieldSpec`。

## 签名 {#signature}

```python
def make_options_spec(spec: ConfigurableFieldSingleOption | ConfigurableFieldMultiOption, description: str | None) -> ConfigurableFieldSpec:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="spec"></span>`spec` | `ConfigurableFieldSingleOption \| ConfigurableFieldMultiOption` | 是 | 单选配置字段 `ConfigurableFieldSingleOption` 或多选配置字段 `ConfigurableFieldMultiOption`。 |
| <span id="description"></span>`description` | `str \| None` | 是 | 字段规范没有自带说明时使用的说明文字。 |

## 返回值 {#returns}

`ConfigurableFieldSpec`

生成的 `ConfigurableFieldSpec`。
