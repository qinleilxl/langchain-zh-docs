---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/_ChatModelBinding/stream_events
title: stream_events
kind: method
descriptionZh: 在保留已绑定参数的同时，调用聊天模型的同步事件流接口。
qualifiedName: langchain_core.language_models.chat_models._ChatModelBinding.stream_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L2660
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在保留已绑定参数的同时，调用聊天模型的同步事件流接口。

## 签名 {#signature}

```python
def stream_events(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None=None,
    *,
    version: Literal['v1', 'v2', 'v3']='v2',
    **kwargs: Any,
) -> Iterator[StreamEvent] | ChatModelStream: ...
```
