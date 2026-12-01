---
source: https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/GenericFakeChatModel
title: GenericFakeChatModel
kind: class
descriptionZh: 用于测试聊天模型接口的通用模拟模型。
qualifiedName: langchain_core.language_models.fake_chat_models.GenericFakeChatModel
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake_chat_models.py#L227
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于测试聊天模型接口的通用模拟模型。它适用于同步和异步测试，会触发 `on_llm_new_token` 以便测试回调，也可将消息拆成片段以测试流式输出。

## 签名 {#signature}

```python
GenericFakeChatModel(
    self,
    *args: Any,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `BaseChatModel`

## 属性 {#properties}

- `messages`
