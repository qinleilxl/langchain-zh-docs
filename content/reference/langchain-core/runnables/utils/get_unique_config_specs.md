---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/get_unique_config_specs
title: get_unique_config_specs
kind: function
descriptionZh: 对一组配置字段规范进行去重。
qualifiedName: langchain_core.runnables.utils.get_unique_config_specs
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L681
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对一组配置字段规范进行去重。

## 签名 {#signature}

```python
def get_unique_config_specs(specs: Iterable[ConfigurableFieldSpec]) -> list[ConfigurableFieldSpec]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="specs"></span>`specs` | `Iterable[ConfigurableFieldSpec]` | 是 | 要去重的配置字段规范。 |

## 返回值 {#returns}

`list[ConfigurableFieldSpec]`

去重后的配置字段规范。
