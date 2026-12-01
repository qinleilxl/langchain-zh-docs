---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat_prompt
title: aformat_prompt
kind: method
descriptionZh: 异步格式化提示。
qualifiedName: langchain_core.prompts.chat.BaseChatPromptTemplate.aformat_prompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L739
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步格式化提示。

应返回 `ChatPromptValue`。

## 签名 {#signature}

```python
async def aformat_prompt(self, **kwargs: Any) -> ChatPromptValue: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于格式化的关键字参数。 |
