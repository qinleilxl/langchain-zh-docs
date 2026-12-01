---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions"
title: "openai_functions"
kind: "module"
descriptionZh: "解析 OpenAI 函数调用输出的解析器。"
qualifiedName: "langchain_core.output_parsers.openai_functions"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析 OpenAI 函数调用输出的解析器。

## 函数 {#functions}

- <span id="member-parse_partial_json-0"></span>[`parse_partial_json()`](https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json)：解析可能缺少闭合花括号的 JSON 字符串。

## 类 {#classes}

- <span id="member-OutputParserException-0"></span>[`OutputParserException`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException)：输出解析器用于报告解析错误的异常。
- <span id="member-BaseCumulativeTransformOutputParser-1"></span>[`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-BaseGenerationOutputParser-2"></span>[`BaseGenerationOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseGenerationOutputParser)：用于解析大语言模型调用输出的基类。
- <span id="member-ChatGeneration-3"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：单条聊天生成结果。
- <span id="member-Generation-4"></span>[`Generation`](https://reference.langchain.com/python/langchain-core/outputs/generation/Generation)：单条文本生成结果。
- <span id="member-OutputFunctionsParser-5"></span>[`OutputFunctionsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/OutputFunctionsParser)：解析取值限于指定集合的输出。
- <span id="member-JsonOutputFunctionsParser-6"></span>[`JsonOutputFunctionsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser)：将输出解析为 JSON 对象。
- <span id="member-JsonKeyOutputFunctionsParser-7"></span>[`JsonKeyOutputFunctionsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonKeyOutputFunctionsParser)：从解析得到的 JSON 对象中取出指定键的值。
- <span id="member-PydanticOutputFunctionsParser-8"></span>[`PydanticOutputFunctionsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/PydanticOutputFunctionsParser)：将输出解析为 Pydantic 对象。
- <span id="member-PydanticAttrOutputFunctionsParser-9"></span>[`PydanticAttrOutputFunctionsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/PydanticAttrOutputFunctionsParser)：从解析得到的 Pydantic 对象中取出指定属性。

## 类型别名 {#type-aliases}

- <span id="member-PydanticBaseModel-0"></span>[`PydanticBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PydanticBaseModel)
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel: type[BaseModel] | type[BaseModelV1]`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
