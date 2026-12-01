---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 表示此 `Runnable` 输入的 Pydantic 模式。
qualifiedName: langchain_core.runnables.base.RunnableLambda.get_input_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4992
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示此 `Runnable` 输入的 Pydantic 模式。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None=None) -> TypeBaseModel:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要使用的配置。 默认值：`None`。 |

## 返回值 {#returns}

`TypeBaseModel`

此 `Runnable` 所使用的输入模式。
