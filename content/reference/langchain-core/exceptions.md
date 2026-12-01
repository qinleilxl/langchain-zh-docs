---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/exceptions"
title: "异常"
qualifiedName: "langchain_core.exceptions"
descriptionZh: "LangChain 的自定义异常、错误代码和故障排查消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LangChain 的自定义异常、错误代码和故障排查消息。

输出解析、追踪和模型调用分别有自己的异常类型。模型调用异常使用统一的类来表示多个提供商共同报告的错误类型；`is_retryable` 表示重试同一请求是否有可能成功。

## 官方分类中列出的类 {#section-classes}

- [`OutputParserException`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException)：输出解析器无法解析模型输出时抛出的异常。
- [`ContextOverflowError`](https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError)：模型输入超出上下文上限时抛出的异常。

## 模块中的其他异常 {#classes}

- [`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)：LangChain 的通用异常基类。
- [`TracerException`](https://reference.langchain.com/python/langchain-core/exceptions/TracerException)：追踪模块异常的基类。
- [`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)：模型调用失败的基类。
- [`ModelAuthenticationError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAuthenticationError)：模型提供商认证失败时抛出的异常（HTTP 401）。
- [`ModelPermissionDeniedError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelPermissionDeniedError)：凭据无权执行模型请求时抛出的异常（HTTP 403）。
- [`ModelInvalidRequestError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelInvalidRequestError)：模型提供商拒绝无效请求时抛出的异常，例如 HTTP 400。
- [`ModelNotFoundError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelNotFoundError)：找不到所请求模型时抛出的异常（HTTP 404）。
- [`ModelRateLimitError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRateLimitError)：超过模型提供商的速率限制时抛出的异常（HTTP 429）。
- [`ModelAPIError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError)：模型提供商报告服务器故障时抛出的异常（HTTP 5xx）。
- [`ModelConnectionError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelConnectionError)：无法连接到模型提供商时抛出的异常。
- [`ModelTimeoutError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelTimeoutError)：模型请求超时时抛出的异常。
- [`ModelRefusalError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError)：模型拒绝生成请求的输出时抛出的异常。

## 错误代码和消息 {#functions}

- [`ErrorCode`](https://reference.langchain.com/python/langchain-core/exceptions/ErrorCode)：故障排查错误代码。
- [`create_message`](https://reference.langchain.com/python/langchain-core/exceptions/create_message)：生成附带排查链接的错误消息。
