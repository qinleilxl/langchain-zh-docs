---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/get_translator
title: get_translator
kind: function
descriptionZh: 获取指定提供商已注册的内容转换函数。
qualifiedName: langchain_core.messages.block_translators.get_translator
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/__init__.py#L57
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取指定提供商已注册的内容转换函数。

## 签名 {#signature}

```python
def get_translator(provider: str) -> dict[str, Callable[..., list[types.ContentBlock]]] | None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="provider"></span>`provider` | `str` | 是 | 模型提供商的名称。 |

## 返回值 {#returns}

`dict[str, Callable[..., list[types.ContentBlock]]] | None`

包含 `'translate_content'` 和 `'translate_content_chunk'` 的字典；如果提供商未注册，则返回 `None`，此时由 `BaseMessage` 尽可能解析内容。
