---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema
title: config_schema
kind: method
descriptionZh: 此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
qualifiedName: langchain_core.runnables.base.Runnable.config_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L598
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。

若要将字段设为可配置，请参阅 `configurable_fields` 和 `configurable_alternatives`。

## 签名 {#signature}

```python
def config_schema(self, *, include: Sequence[str] | None=None) -> type[BaseModel]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="include"></span>`include` | `Sequence[str] \| None` | 否 | 要纳入配置模式的字段列表。 默认值：`None`。 |

## 返回值 {#returns}

`type[BaseModel]`

用于验证配置的 Pydantic 模型。
