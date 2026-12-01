---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/aformat
title: aformat
kind: method
descriptionZh: 根据输入异步格式化提示并生成字符串。
qualifiedName: langchain_core.prompts.few_shot.FewShotChatMessagePromptTemplate.aformat
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot.py#L455
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据输入异步格式化提示并生成字符串。

用此方法生成由聊天消息组成的提示的字符串表示。

可将结果传给以字符串为输入的补全语言模型，也可用于调试。

## 签名 {#signature}

```python
async def aformat(self, **kwargs: Any) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于格式化的关键字参数。 |

## 返回值 {#returns}

`str`

提示的字符串表示。
