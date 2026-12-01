---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools"
title: "openai_tools"
kind: "module"
descriptionZh: "解析 OpenAI 工具调用输出的工具。"
qualifiedName: "langchain_core.output_parsers.openai_tools"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析 OpenAI 工具调用输出的工具。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/logger)

## 函数 {#functions}

- <span id="member-invalid_tool_call-0"></span>[`invalid_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/invalid_tool_call)：创建无效工具调用的记录。
- <span id="member-create_tool_call-1"></span>[`create_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/tool_call)：创建工具调用。
- <span id="member-raise_if_refused-2"></span>[`raise_if_refused()`](https://reference.langchain.com/python/langchain-core/output_parsers/_refusal/raise_if_refused)：如果模型拒绝作答，则抛出 `ModelRefusalError`。
- <span id="member-parse_partial_json-3"></span>[`parse_partial_json()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json)：解析可能缺少闭合花括号的 JSON 字符串。
- <span id="member-parse_tool_call-4"></span>[`parse_tool_call()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/parse_tool_call)：解析单个工具调用。
- <span id="member-make_invalid_tool_call-5"></span>[`make_invalid_tool_call()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/make_invalid_tool_call)：从原始工具调用构造 `InvalidToolCall`。
- <span id="member-parse_tool_calls-6"></span>[`parse_tool_calls()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/parse_tool_calls)：解析一组工具调用。

## 类 {#classes}

- <span id="member-OutputParserException-0"></span>[`OutputParserException`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException)：输出解析器用于报告解析错误的异常。
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：AI 消息。
- <span id="member-InvalidToolCall-2"></span>[`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)：关于大语言模型输出可能出错的说明。
- <span id="member-BaseCumulativeTransformOutputParser-3"></span>[`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-ChatGeneration-4"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：单条聊天生成结果。
- <span id="member-Generation-5"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：单条文本生成结果。
- <span id="member-JsonOutputToolsParser-6"></span>[`JsonOutputToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser)：从 OpenAI 的响应中解析工具调用。
- <span id="member-JsonOutputKeyToolsParser-7"></span>[`JsonOutputKeyToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser)：从 OpenAI 的响应中解析工具调用。
- <span id="member-PydanticToolsParser-8"></span>[`PydanticToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser)：从 OpenAI 的响应中解析工具调用。

## 类型别名 {#type-aliases}

- <span id="member-TypeBaseModel-0"></span>[`TypeBaseModel: type[BaseModel] | type[BaseModelV1]`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
