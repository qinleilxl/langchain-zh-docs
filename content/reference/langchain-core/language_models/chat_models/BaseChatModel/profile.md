---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/profile
title: profile
kind: attribute
descriptionZh: 描述模型能力的配置档案。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.profile
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L419
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

描述模型能力的配置档案。

**测试版功能**

当前为测试版，模型能力档案的格式可能会变化。

若未指定，且供应商软件包提供了相应数据，则在初始化时自动加载。

此档案可描述上下文窗口大小、支持的模态，以及是否支持工具调用、结构化输出等功能。

**在 `langchain-core` 1.1.0 中新增**

## 签名 {#signature}

```python
profile: ModelProfile | None = Field(default=None, exclude=True)
```
