---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/lookup"
title: "lookup"
qualifiedName: "langchain_core.caches.InMemoryCache.lookup"
descriptionZh: "按提示和模型配置查询缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L201"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按提示和模型配置查询缓存。

以内存中的 `(prompt, llm_string)` 二元组为键。查询不会改变插入顺序。

## 签名 {#signature}

~~~python
def lookup(self, prompt: str, llm_string: str) -> RETURN_VAL_TYPE | None:
~~~

## 参数 {#parameters}

- <span id="prompt"></span>`prompt`（`str`）：提示的字符串表示。对于聊天模型，应使用能表示实际发给模型的提示的序列化字符串。
- <span id="llm_string"></span>`llm_string`（`str`）：模型调用配置的字符串表示，可包含模型名称、温度、停止词元、最大词元数等设置。

## 返回值 {#returns}

命中时返回缓存的 `RETURN_VAL_TYPE`（`Generation` 或其子类的序列）；未命中时返回 `None`。
