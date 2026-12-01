---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema
title: get_config_jsonschema
kind: method
descriptionZh: 获取表示此 `Runnable` 配置的 JSON Schema。
qualifiedName: langchain_core.runnables.base.Runnable.get_config_jsonschema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L641
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取表示此 `Runnable` 配置的 JSON Schema。

## 签名 {#signature}

```python
def get_config_jsonschema(self, *, include: Sequence[str] | None=None) -> dict[str, Any]:
    ...
```

## 说明 {#description}

**新增于 `langchain-core` 0.3.0**

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="include"></span>`include` | `Sequence[str] \| None` | 否 | 要纳入配置模式的字段列表。 默认值：`None`。 |

## 返回值 {#returns}

`dict[str, Any]`

表示此 `Runnable` 配置的 JSON Schema。
