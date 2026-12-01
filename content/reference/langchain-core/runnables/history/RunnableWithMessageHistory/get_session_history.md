---
source: https://reference.langchain.com/python/langchain-core/runnables/history/RunnableWithMessageHistory/get_session_history
title: get_session_history
kind: attribute
descriptionZh: 返回新的 `BaseChatMessageHistory` 的函数。
qualifiedName: langchain_core.runnables.history.RunnableWithMessageHistory.get_session_history
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/history.py#L227
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回新的 `BaseChatMessageHistory` 的函数。

此函数可以接收一个名为 `session_id` 的字符串位置参数，并返回相应的聊天消息历史实例。

## 签名 {#signature}

```python
get_session_history: GetSessionHistoryCallable
```
