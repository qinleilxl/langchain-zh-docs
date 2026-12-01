---
source: https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/achunks_to_events
title: achunks_to_events
kind: function
descriptionZh: 用于异步流式处理的 `chunks_to_events` 对应版本。
qualifiedName: langchain_core.language_models._compat_bridge.achunks_to_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_compat_bridge.py#L692
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于异步流式处理的 `chunks_to_events` 对应版本。

## 签名 {#signature}

```python
async def achunks_to_events(
    chunks: AsyncIterator[ChatGenerationChunk],
    *,
    message_id: str | None=None,
    generation_info: dict[str, Any] | None=None,
) -> AsyncIterator[MessagesData]: ...
```
