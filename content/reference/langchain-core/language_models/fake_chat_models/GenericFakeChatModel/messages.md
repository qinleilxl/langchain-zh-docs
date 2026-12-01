---
source: https://reference.langchain.com/python/langchain-core/language_models/fake_chat_models/GenericFakeChatModel/messages
title: messages
kind: attribute
descriptionZh: 获取消息迭代器。
qualifiedName: langchain_core.language_models.fake_chat_models.GenericFakeChatModel.messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake_chat_models.py#L238
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取消息迭代器。

如需更通用的接口，可以扩展到支持可调用对象、字典、字符串等类型。

**说明**

若要传入列表，可用 `iter` 将它转换成迭代器。

**警告**

尚未实现流式传输。后续可考虑委托给 invoke，再将输出拆成消息分块。

## 签名 {#signature}

```python
messages: Iterator[AIMessage | str]
```
