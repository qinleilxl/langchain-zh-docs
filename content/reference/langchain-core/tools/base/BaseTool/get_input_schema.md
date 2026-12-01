---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 获取工具的输入模式。
qualifiedName: langchain_core.tools.base.BaseTool.get_input_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L741
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取工具的输入模式。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None = None) -> TypeBaseModel:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 工具运行配置。默认值：`None`。 |

## 返回值 {#returns}

`TypeBaseModel`

工具的输入模式。

如果 `args_schema` 是 Pydantic 模型类，直接返回该类；如果它是 JSON Schema 字典，则委托给父类。未设置参数模式时，根据工具的 `_run` 方法推断输入模式。
