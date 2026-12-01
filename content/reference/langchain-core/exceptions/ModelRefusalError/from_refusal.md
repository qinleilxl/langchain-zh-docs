---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/from_refusal"
title: "from_refusal"
qualifiedName: "langchain_core.exceptions.ModelRefusalError.from_refusal"
descriptionZh: "从标准拒绝内容块创建模型拒绝异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L169"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从标准拒绝内容块创建模型拒绝异常。

如果拒绝块的 `extras["category"]` 或 `refusal` 文本有值，会将其写入异常消息。异常的 `raw_message` 保留原始模型消息。

## 签名 {#signature}

~~~python
@classmethod
def from_refusal(
    cls, refusal: RefusalContentBlock, *, raw_message: BaseMessage
) -> ModelRefusalError:
~~~

## 参数 {#parameters}

- <span id="refusal"></span>`refusal`（`RefusalContentBlock`）：取自原始响应 `content_blocks` 的标准拒绝块。
- <span id="raw_message"></span>`raw_message`（`BaseMessage`）：包含拒绝块的模型原始响应。

## 返回值 {#returns}

`ModelRefusalError`：保存原始消息，并在错误说明中包含可用的拒绝类别和文本。
