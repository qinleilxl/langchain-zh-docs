---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL"
title: "ImageURL"
qualifiedName: "langchain_core.prompt_values.ImageURL"
descriptionZh: "多模态模型使用的 OpenAI 格式图像 URL。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

多模态模型使用的 OpenAI 格式图像 URL。

对应 OpenAI Chat Completions API 中内层的 `image_url` 对象，供 [`ImagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate) 和 [`ChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate) 使用。

如果需要在不同模型提供商之间使用统一的消息格式，请使用 LangChain 的 [`ImageContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ImageContentBlock)。

> **注意：** 直接构造普通 `ImageURL` 字典时，`TypedDict` 不会在运行时验证 `detail`。若直接把字典交给下游 API，取值由该 API 检查；这允许使用 API 新增的值，无需升级 LangChain。但如果将字典传给 `ImagePromptValue`，该 Pydantic 模型会按照其类型声明检查取值。

## 签名 {#signature}

~~~python
class ImageURL(TypedDict, total=False):
    detail: Literal["auto", "low", "high"]
    url: str
~~~

## 基类 {#extends}

`typing_extensions.TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

可传入任意声明的键作为关键字参数，也可不传。`total=False` 表示两个键均可省略；运行时得到一个普通字典，不会由 `TypedDict` 校验。

## 字段 {#properties}

- <span id="member-detail-0"></span>[`detail`](https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL/detail)：图像的细节级别。
- <span id="member-url-1"></span>[`url`](https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL/url)：图像的 URL 或 base64 编码的图像数据。
