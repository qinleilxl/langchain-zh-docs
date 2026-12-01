---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/json"
title: "json"
kind: "module"
descriptionZh: "用于 JSON 输出的解析器。"
qualifiedName: "langchain_core.output_parsers.json"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/json.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于 JSON 输出的解析器。

## 属性 {#properties}

- <span id="member-JSON_FORMAT_INSTRUCTIONS-0"></span>[`JSON_FORMAT_INSTRUCTIONS: str`](https://reference.langchain.com/python/langchain-core/output_parsers/format_instructions/JSON_FORMAT_INSTRUCTIONS)
- <span id="member-TBaseModel-1"></span>[`TBaseModel`](https://reference.langchain.com/python/langchain-core/output_parsers/json/TBaseModel)
- <span id="member-SimpleJsonOutputParser-2"></span>[`SimpleJsonOutputParser: JsonOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/json/SimpleJsonOutputParser)

## 函数 {#functions}

- <span id="member-raise_if_refused-0"></span>[`raise_if_refused()`](https://reference.langchain.com/python/langchain-core/output_parsers/_refusal/raise_if_refused)：如果模型拒绝作答，则抛出 `ModelRefusalError`。
- <span id="member-parse_and_check_json_markdown-1"></span>[`parse_and_check_json_markdown()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_and_check_json_markdown)：从 Markdown 文本中提取并解析 JSON 字符串，再检查所需键是否齐全。
- <span id="member-parse_json_markdown-2"></span>[`parse_json_markdown()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_json_markdown)：从 Markdown 文本中提取并解析 JSON 字符串。
- <span id="member-parse_partial_json-3"></span>[`parse_partial_json()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json)：解析可能缺少闭合花括号的 JSON 字符串。

## 类 {#classes}

- <span id="member-OutputParserException-0"></span>[`OutputParserException`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException)：输出解析器用于报告解析错误的异常。
- <span id="member-BaseCumulativeTransformOutputParser-1"></span>[`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-ChatGeneration-2"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：单条聊天生成结果。
- <span id="member-Generation-3"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：单条文本生成结果。
- <span id="member-JsonOutputParser-4"></span>[`JsonOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/json/JsonOutputParser)：将大语言模型的调用输出解析为 JSON 对象。

## 类型别名 {#type-aliases}

- <span id="member-PydanticBaseModel-0"></span>[`PydanticBaseModel`](https://reference.langchain.com/python/langchain-core/output_parsers/json/PydanticBaseModel)
