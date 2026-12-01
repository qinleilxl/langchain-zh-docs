---
source: https://reference.langchain.com/python/langchain-core/messages/content
title: content
kind: module
descriptionZh: 用于大语言模型输入和输出的标准多模态内容块。
qualifiedName: langchain_core.messages.content
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于大语言模型输入和输出的标准多模态内容块。

此模块提供标准化的数据结构，用于表示大语言模型的输入和输出。核心抽象是**内容块**（Content Block），也就是一种 `TypedDict`。

**为什么需要统一格式**

不同大语言模型提供商使用不同且互不兼容的 API 结构。此模块提供一种统一的格式，方便接入不同提供商。传给模型或由模型返回的消息都是一个内容块列表，可以按顺序交错排列文本、图像等内容。

各提供商的适配器负责将这组标准内容块转换为其 API 要求的格式。

**扩展方式**

尚未映射为标准内容块的数据可使用 `NonStandardContentBlock` 表示，这样可以携带提供商特有的数据，同时保留类型检查和校验。

标准内容块中的 `extras` 字段默认支持提供商特有的字段，可以在不破坏标准结构的情况下携带额外的元数据。下面以 Google 的思维签名为例：

```python
AIMessage(
    content=[
        {
            "type": "text",
            "text": "J'adore la programmation.",
            "extras": {"signature": "EpoWCpc..."},  # Thought signature
        }
    ], ...
)
```

**说明**

在 [PEP 728](https://peps.python.org/pep-0728/) 得到广泛支持后，计划为内容块添加 `extra_items=Any` 参数，通知类型检查器允许在 `extras` 字段之外添加提供商特有的字段。这将成为添加此类元数据的标准方式。

**补充示例**

**按照 PEP 728 添加提供商特有字段的示例：**

```python
# Content block definition
# NOTE: `extra_items=Any`
class TextContentBlock(TypedDict, extra_items=Any):
    type: Literal["text"]
    id: NotRequired[str]
    text: str
    annotations: NotRequired[list[Annotation]]
    index: NotRequired[int]
```

```python
from langchain_core.messages.content import TextContentBlock

# Create a text content block with provider-specific fields
my_block: TextContentBlock = {
    # Add required fields
    "type": "text",
    "text": "Hello, world!",
    # Additional fields not specified in the TypedDict
    # These are valid with PEP 728 and are typed as Any
    "openai_metadata": {"model": "gpt-5.5", "temperature": 0.7},
    "anthropic_usage": {"input_tokens": 10, "output_tokens": 20},
    "custom_field": "any value",
}

# Mutating an existing block to add provider-specific fields
openai_data = my_block["openai_metadata"]  # Type: Any
```

**用法示例**

```python
# Direct construction
from langchain_core.messages.content import TextContentBlock, ImageContentBlock

multimodal_message: AIMessage(
    content_blocks=[
        TextContentBlock(type="text", text="What is shown in this image?"),
        ImageContentBlock(
            type="image",
            url="https://www.langchain.com/images/brand/langchain_logo_text_w_white.png",
            mime_type="image/png",
        ),
    ]
)

# Using factories
from langchain_core.messages.content import create_text_block, create_image_block

multimodal_message: AIMessage(
    content=[
        create_text_block("What is shown in this image?"),
        create_image_block(
            url="https://www.langchain.com/images/brand/langchain_logo_text_w_white.png",
            mime_type="image/png",
        ),
    ]
)
```

使用工厂函数有以下好处：

- 未提供 ID 时自动生成。
- 不必手动指定 `type` 字段。

## 属性 {#properties}

- <span id="member-KNOWN_BLOCK_TYPES-0"></span>[`KNOWN_BLOCK_TYPES: set`](https://reference.langchain.com/python/langchain-core/messages/content/KNOWN_BLOCK_TYPES)

## 函数 {#functions}

- <span id="member-ensure_id-0"></span>[`ensure_id()`](https://reference.langchain.com/python/langchain-core/utils/utils/ensure_id)
- <span id="member-is_data_content_block-1"></span>[`is_data_content_block()`](https://reference.langchain.com/python/langchain-core/messages/content/is_data_content_block)
- <span id="member-create_text_block-2"></span>[`create_text_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_text_block)
- <span id="member-create_image_block-3"></span>[`create_image_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_image_block)
- <span id="member-create_video_block-4"></span>[`create_video_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_video_block)
- <span id="member-create_audio_block-5"></span>[`create_audio_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_audio_block)
- <span id="member-create_file_block-6"></span>[`create_file_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_file_block)
- <span id="member-create_plaintext_block-7"></span>[`create_plaintext_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_plaintext_block)
- <span id="member-create_tool_call-8"></span>[`create_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/content/create_tool_call)
- <span id="member-create_reasoning_block-9"></span>[`create_reasoning_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_reasoning_block)
- <span id="member-create_citation-10"></span>[`create_citation()`](https://reference.langchain.com/python/langchain-core/messages/content/create_citation)
- <span id="member-create_non_standard_block-11"></span>[`create_non_standard_block()`](https://reference.langchain.com/python/langchain-core/messages/content/create_non_standard_block)

## 类 {#classes}

- <span id="member-Citation-0"></span>[`Citation`](https://reference.langchain.com/python/langchain-core/messages/content/Citation)
- <span id="member-NonStandardAnnotation-1"></span>[`NonStandardAnnotation`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation)
- <span id="member-TextContentBlock-2"></span>[`TextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock)
- <span id="member-ToolCall-3"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall)
- <span id="member-ToolCallChunk-4"></span>[`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk)
- <span id="member-InvalidToolCall-5"></span>[`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)
- <span id="member-ServerToolCall-6"></span>[`ServerToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall)
- <span id="member-ServerToolCallChunk-7"></span>[`ServerToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk)
- <span id="member-ServerToolResult-8"></span>[`ServerToolResult`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult)
- <span id="member-ReasoningContentBlock-9"></span>[`ReasoningContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock)
- <span id="member-RefusalContentBlock-10"></span>[`RefusalContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock)
- <span id="member-ImageContentBlock-11"></span>[`ImageContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ImageContentBlock)
- <span id="member-VideoContentBlock-12"></span>[`VideoContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/VideoContentBlock)
- <span id="member-AudioContentBlock-13"></span>[`AudioContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/AudioContentBlock)
- <span id="member-PlainTextContentBlock-14"></span>[`PlainTextContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock)
- <span id="member-FileContentBlock-15"></span>[`FileContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock)
- <span id="member-NonStandardContentBlock-16"></span>[`NonStandardContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock)

## 类型别名 {#type-aliases}

- <span id="member-Annotation-0"></span>[`Annotation`](https://reference.langchain.com/python/langchain-core/messages/content/Annotation)
- <span id="member-DataContentBlock-1"></span>[`DataContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/DataContentBlock)
- <span id="member-ToolContentBlock-2"></span>[`ToolContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ToolContentBlock)
- <span id="member-ContentBlock-3"></span>[`ContentBlock`](https://reference.langchain.com/python/langchain-core/messages/content/ContentBlock)
