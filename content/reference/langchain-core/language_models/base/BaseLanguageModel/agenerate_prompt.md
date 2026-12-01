---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/agenerate_prompt
title: agenerate_prompt
kind: method
descriptionZh: 异步将一组提示传给模型，返回模型的生成结果。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.agenerate_prompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L361
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步将一组提示传给模型，返回模型的生成结果。

对于提供批处理 API 的模型，此方法应使用批量调用。

以下情况可用此方法：

1. 利用批量调用；
2. 除了排名最高的生成结果，还需要模型提供更多输出；
3. 构建不依赖底层语言模型类型的链，例如同时兼容纯文本补全模型和聊天模型。

## 签名 {#signature}

```python
async def agenerate_prompt(
    self,
    prompts: list[PromptValue],
    stop: list[str] | None=None,
    callbacks: Callbacks=None,
    **kwargs: Any,
) -> LLMResult: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prompts"></span>`prompts` | `list[PromptValue]` | 是 | `PromptValue` 对象列表。`PromptValue` 可转换为任意语言模型所需的格式：纯文本生成模型使用字符串，聊天模型使用 `BaseMessage` 对象。 |
| <span id="stop"></span>`stop` | `list[str] \| None` | 否 | 生成时使用的停止序列。模型输出会在任意一个停止子串首次出现的位置截断。 默认值：`None`。 |
| <span id="callbacks"></span>`callbacks` | `Callbacks` | 否 | 要传入的 `Callbacks`，用于在生成过程中执行日志记录、流式传输等附加操作。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他任意关键字参数，通常会传给模型供应商的 API。 |

## 返回值 {#returns}

`LLMResult`

一个 `LLMResult`，包含每个输入提示的候选 `Generation` 列表，以及模型供应商特有的附加输出。
