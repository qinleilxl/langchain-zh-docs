---
kind: "enum"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode"
title: "ErrorCode"
qualifiedName: "langchain_core.exceptions.ErrorCode"
descriptionZh: "用于指向 LangChain 故障排查指南的错误代码枚举。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L190"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于指向 LangChain 故障排查指南的错误代码枚举。

每个成员的 `.value` 是同名的字符串。把成员传给 `create_message()` 可在错误消息中附上对应的排查链接。并非所有枚举成员都已用于 Python 的错误路径。

## 签名 {#signature}

~~~python
ErrorCode(value)
~~~

## 继承关系 {#extends}

`enum.Enum`

## 属性 {#properties}

- <span id="member-INVALID_PROMPT_INPUT-0"></span>[`INVALID_PROMPT_INPUT`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/INVALID_PROMPT_INPUT)：输入不符合提示模板的要求。
- <span id="member-INVALID_TOOL_RESULTS-1"></span>[`INVALID_TOOL_RESULTS`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/INVALID_TOOL_RESULTS)：工具调用的结果无效。
- <span id="member-MESSAGE_COERCION_FAILURE-2"></span>[`MESSAGE_COERCION_FAILURE`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/MESSAGE_COERCION_FAILURE)：无法将输入转换为消息。
- <span id="member-MODEL_AUTHENTICATION-3"></span>[`MODEL_AUTHENTICATION`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/MODEL_AUTHENTICATION)：模型提供商认证失败。
- <span id="member-MODEL_NOT_FOUND-4"></span>[`MODEL_NOT_FOUND`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/MODEL_NOT_FOUND)：找不到请求的模型。
- <span id="member-MODEL_RATE_LIMIT-5"></span>[`MODEL_RATE_LIMIT`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/MODEL_RATE_LIMIT)：超过模型提供商的速率限制。
- <span id="member-OUTPUT_PARSING_FAILURE-6"></span>[`OUTPUT_PARSING_FAILURE`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode/OUTPUT_PARSING_FAILURE)：模型输出解析失败。
