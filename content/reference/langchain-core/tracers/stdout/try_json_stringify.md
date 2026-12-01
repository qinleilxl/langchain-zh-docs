---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout/try_json_stringify"
title: "try_json_stringify"
qualifiedName: "langchain_core.tracers.stdout.try_json_stringify"
descriptionZh: "尝试将对象序列化为 JSON 字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py#L14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

尝试将对象序列化为 JSON 字符串。

使用两空格缩进，保留非 ASCII 字符。如果序列化时抛出异常，则返回指定的备用字符串。

## 签名 {#signature}

~~~python
def try_json_stringify(obj: Any, fallback: str) -> str:
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：要转换为 JSON 的对象。
- <span id="fallback"></span>`fallback: str`：对象无法序列化时要返回的字符串。

## 返回值 {#returns}

`str`：成功时为 JSON 字符串，失败时为 `fallback`。
