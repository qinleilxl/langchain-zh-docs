---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/user_profile_id"
title: "user_profile_id"
kind: "attribute"
descriptionZh: "用于归属此次请求的用户配置文件 ID。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.user_profile_id"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1602"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

用于归属此次请求的用户配置文件 ID。

代表组织之外的其他方提出请求时使用。设置后会自动启用所需的 `user-profiles` 测试版功能，请求将通过 `client.beta.messages.create` 发送。

也可以在调用时覆盖这里配置的值，例如 `model.invoke(..., user_profile_id="uprof_...")`。


## 签名 {#signature}


~~~python
user_profile_id: str | None = None
~~~
