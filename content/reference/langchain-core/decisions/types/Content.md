---
kind: "type"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Content"
title: "Content"
qualifiedName: "langchain_core.decisions.types.Content"
descriptionZh: "问题指令可使用的文本、JSON 对象或 JSON 数组。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L13"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

问题指令可使用的文本、JSON 对象或 JSON 数组。

和 [`State`](https://reference.langchain.com/python/langchain-core/decisions/types/State) 一样，LangChain 标准媒体数据块可出现在指令和判断标准中的任意位置。提供方会将这些数据块按媒体发送；若其 API 不接受问题中的这类媒体，则会报错。

## 签名 {#signature}

~~~python
Content: TypeAlias = str | dict[str, JsonValue] | list[JsonValue]
~~~
