---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/_ChatModelStreamBase/fail
title: fail
kind: method
descriptionZh: 将流标记为出错，并将错误传给所有投影。
qualifiedName: langchain_core.language_models.chat_model_stream._ChatModelStreamBase.fail
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1097
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将流标记为出错，并将错误传给所有投影。

这是公开 API。流驱动程序（`stream_events(version="v3")` 或 `astream_events(version="v3")`）会在底层生产者抛出异常时调用它；`dispatch` 收到 `error` 协议事件时也会调用它，取消流程同样会使用它。

## 签名 {#signature}

```python
def fail(self, error: BaseException) -> None: ...
```
