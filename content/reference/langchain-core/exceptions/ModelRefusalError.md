---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError"
title: "ModelRefusalError"
qualifiedName: "langchain_core.exceptions.ModelRefusalError"
descriptionZh: "模型拒绝生成请求的输出时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L137"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型拒绝生成请求的输出时抛出的异常。

提供商通常用成功响应表示模型拒绝，而不是返回 HTTP 错误。例如 Anthropic 的 `stop_reason="refusal"` 和 OpenAI Structured Outputs 的 `refusal` 字段。直接调用模型时，此类消息会原样返回。

对于必须读取被拒绝生成的内容的调用（例如 `with_structured_output`），集成会抛出此异常，调用方因而能以统一的方式处理拒绝，而不是收到解析错误。原样重试通常不会成功。

自 `langchain-core` 1.7.5 起提供。

## 签名 {#signature}

~~~python
ModelRefusalError(
    message: str = "Model refused to produce the requested output",
    *,
    raw_message: BaseMessage | None = None,
) -> None
~~~

## 继承关系 {#extends}

[`ModelError`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError)

## 参数 {#parameters}

- <span id="message"></span>`message`（`str`）：错误消息。省略时为 `"Model refused to produce the requested output"`。
- <span id="raw_message"></span>`raw_message`（`BaseMessage | None`）：包含拒绝的原始模型响应。可在其 `content_blocks` 中查找拒绝块；提供商特有的详情保存在该块的 `extras` 中。默认为 `None`。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    message: str = "Model refused to produce the requested output",
    *,
    raw_message: BaseMessage | None = None,
) -> None:
~~~

## 属性 {#properties}

- <span id="member-raw_message-0"></span>[`raw_message`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/raw_message)：包含模型拒绝内容的原始消息。

## 方法 {#methods}

- <span id="member-from_refusal-0"></span>[`from_refusal`](https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/from_refusal)：从标准拒绝内容块创建模型拒绝异常。

## 继承自 `ModelError` {#inherited-modelerror}

- <span id="inherited-ModelError-is_retryable-0"></span>[`is_retryable`](https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable)：指示重试同一模型请求是否有可能成功。

## 相关文档 {#related-docs}

- [模型](https://docs.langchain.com/oss/python/langchain/models)
- [内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
