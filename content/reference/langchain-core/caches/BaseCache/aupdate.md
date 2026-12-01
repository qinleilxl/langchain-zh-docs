---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/caches/BaseCache/aupdate"
title: "aupdate"
qualifiedName: "langchain_core.caches.BaseCache.aupdate"
descriptionZh: "异步按提示和模型配置写入缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L125"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按提示和模型配置写入缓存。

缓存实现应根据 `prompt` 与 `llm_string` 共同生成键，例如用分隔符拼接。查询和写入必须使用同一种键规则。

基类默认在执行器里调用同步实现；支持原生异步 I/O 的子类可重写此方法。

## 签名 {#signature}

~~~python
async def aupdate(
    self, prompt: str, llm_string: str, return_val: RETURN_VAL_TYPE
) -> None:
~~~

## 参数 {#parameters}

- <span id="prompt"></span>`prompt`（`str`）：提示的字符串表示。对于聊天模型，应使用能表示实际发给模型的提示的序列化字符串。
- <span id="llm_string"></span>`llm_string`（`str`）：模型调用配置的字符串表示，可包含模型名称、温度、停止词元、最大词元数等设置。
- <span id="return_val"></span>`return_val`（`RETURN_VAL_TYPE`）：要缓存的生成结果序列。元素为 [`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation) 或其子类。

## 返回值 {#returns}

`None`。
