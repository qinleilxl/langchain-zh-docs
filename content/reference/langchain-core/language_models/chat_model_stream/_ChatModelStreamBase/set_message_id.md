---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/_ChatModelStreamBase/set_message_id
title: set_message_id
kind: method
descriptionZh: 运行启动后为消息分配稳定标识符。
qualifiedName: langchain_core.language_models.chat_model_stream._ChatModelStreamBase.set_message_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L634
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

运行启动后为消息分配稳定标识符。

`on_chat_model_start` 生成运行 ID 后，由流驱动程序（`stream_events(version="v3")` 或 `astream_events(version="v3")`）调用此方法。终端用户代码不应调用它。

## 签名 {#signature}

```python
def set_message_id(self, message_id: str) -> None: ...
```
