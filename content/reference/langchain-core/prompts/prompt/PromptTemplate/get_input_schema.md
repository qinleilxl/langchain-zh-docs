---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/get_input_schema
title: get_input_schema
kind: method
descriptionZh: 获取提示的输入模式。
qualifiedName: langchain_core.prompts.prompt.PromptTemplate.get_input_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py#L127
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取提示的输入模式。

## 签名 {#signature}

```python
def get_input_schema(self, config: RunnableConfig | None=None) -> type[BaseModel]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | `Runnable` 的运行配置。 默认值：`None`。 |

## 返回值 {#returns}

`type[BaseModel]`

提示的输入模式。
