---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/alookup"
title: "alookup"
qualifiedName: "langchain_core.caches.InMemoryCache.alookup"
descriptionZh: "异步按提示和模型配置查询缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L238"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按提示和模型配置查询缓存。

以内存中的 `(prompt, llm_string)` 二元组为键。查询不会改变插入顺序。

直接调用内存中的同步实现，不会把工作提交给执行器。

## 签名 {#signature}

~~~python
async def alookup(self, prompt: str, llm_string: str) -> RETURN_VAL_TYPE | None:
~~~

## 参数 {#parameters}

- <span id="prompt"></span>`prompt`（`str`）：提示的字符串表示。对于聊天模型，应使用能表示实际发给模型的提示的序列化字符串。
- <span id="llm_string"></span>`llm_string`（`str`）：模型调用配置的字符串表示，可包含模型名称、温度、停止词元、最大词元数等设置。

## 返回值 {#returns}

命中时返回缓存的 `RETURN_VAL_TYPE`（`Generation` 或其子类的序列）；未命中时返回 `None`。
