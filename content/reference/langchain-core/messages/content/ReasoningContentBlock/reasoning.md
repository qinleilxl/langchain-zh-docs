---
source: https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/reasoning
title: reasoning
kind: attribute
descriptionZh: 推理文本。
qualifiedName: langchain_core.messages.content.ReasoningContentBlock.reasoning
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L480
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

推理文本。

思考过程的摘要或原始推理文本。

常从模型响应的 `<think>` 标签中提取。

## 签名 {#signature}

```python
reasoning: NotRequired[str]
```
