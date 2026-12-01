---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/_ChatModelStreamBase/dispatch
title: dispatch
kind: method
descriptionZh: 将协议事件转交给相应的内部处理程序。
qualifiedName: langchain_core.language_models.chat_model_stream._ChatModelStreamBase.dispatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L667
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将协议事件转交给相应的内部处理程序。

将事件送入流的公开入口。流驱动程序（`stream_events(version="v3")` 的推进函数及其异步版本）可调用它，需要注入协议事件的观察者或测试也可使用。

## 签名 {#signature}

```python
def dispatch(self, event: Mapping[str, Any]) -> None: ...
```
