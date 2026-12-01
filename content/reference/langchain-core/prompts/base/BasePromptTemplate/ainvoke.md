---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/ainvoke
title: ainvoke
kind: method
descriptionZh: 异步调用提示。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.ainvoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L238
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步调用提示。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: builtins.dict[str, Any],
    config: RunnableConfig | None=None,
    **kwargs: Any,
) -> PromptValue: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="input"></span>`input` | `builtins.dict[str, Any]` | 是 | 提示的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 提示的运行配置。 默认值：`None`。 |

## 返回值 {#returns}

`PromptValue`

提示的输出。
