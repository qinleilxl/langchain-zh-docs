---
source: https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/CompatBlock
title: CompatBlock
kind: attribute
descriptionZh: 内容块在内部使用的工作类型。
qualifiedName: langchain_core.language_models._compat_bridge.CompatBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_compat_bridge.py#L76
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

内容块在内部使用的工作类型。

兼容桥内部使用普通字典：`langchain_core.messages.content` 中 `msg.content_blocks` 返回的 `ContentBlock` 与 `langchain_protocol.protocol` 中用于传输和事件的 `ContentBlock` 是两个独立、结构相近的联合类型。两者虽然几乎同构，却不符合 mypy 的兼容判定。经由 `dict[str, Any]` 可以在二者间转换。唯一执行强制类型转换的位置见 `_to_protocol_block`。

## 签名 {#signature}

```python
CompatBlock = dict[str, Any]
```
