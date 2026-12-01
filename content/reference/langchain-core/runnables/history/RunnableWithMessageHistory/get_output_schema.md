---
source: https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_output_schema
title: get_output_schema
kind: method
descriptionZh: 获取用于验证 `Runnable` 输出的 Pydantic 模型。
qualifiedName: langchain_core.runnables.history.RunnableWithMessageHistory.get_output_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/history.py#L420
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取用于验证 `Runnable` 输出的 Pydantic 模型。

使用 `configurable_fields` 或 `configurable_alternatives` 的 `Runnable` 具有动态输出模式。具体模式取决于调用时使用的配置。

此方法可获取指定配置下的输出模式。

## 签名 {#signature}

```python
def get_output_schema(self, config: RunnableConfig | None=None) -> type[BaseModel]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 生成模式时使用的配置。 默认值：`None`。 |

## 返回值 {#returns}

`type[BaseModel]`

用于验证输出的 Pydantic 模型。
