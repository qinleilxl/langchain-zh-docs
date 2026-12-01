---
source: "https://reference.langchain.com/python/langchain-core/output_parsers"
title: "output_parsers"
kind: "module"
descriptionZh: "`OutputParser` 类将大语言模型的调用输出解析为结构化数据。"
qualifiedName: "langchain_core.output_parsers"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

`OutputParser` 类将大语言模型的调用输出解析为结构化数据。

**结构化输出**

输出解析器是早期从大语言模型获取结构化输出的一种解决方案。

如今大多数大语言模型都原生支持[结构化输出](https://docs.langchain.com/oss/python/langchain/models#structured-output)。这时通常无需另用输出解析器，直接使用模型内置的功能即可。参阅[所用模型的文档](https://docs.langchain.com/oss/python/integrations/providers/overview)，了解如何直接获得结构化输出。

当模型不原生支持结构化输出，或需要进一步处理、验证模型返回的内容时，输出解析器仍然有用。

## 属性 {#properties}

- <span id="member-SimpleJsonOutputParser-0"></span>[`SimpleJsonOutputParser: JsonOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/json/SimpleJsonOutputParser)

## 函数 {#functions}

<span id="methods"></span>

- <span id="member-import_attr-0"></span>[`import_attr()`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包中的指定模块导入属性。

## 类 {#classes}

- <span id="member-BaseGenerationOutputParser-0"></span>[`BaseGenerationOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseGenerationOutputParser)：用于解析大语言模型调用输出的基类。
- <span id="member-BaseLLMOutputParser-1"></span>[`BaseLLMOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser)：用于解析模型输出的抽象基类。
- <span id="member-BaseOutputParser-2"></span>[`BaseOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser)：用于解析大语言模型调用输出的基类。
- <span id="member-JsonOutputParser-3"></span>[`JsonOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/json/JsonOutputParser)：将大语言模型的调用输出解析为 JSON 对象。
- <span id="member-CommaSeparatedListOutputParser-4"></span>[`CommaSeparatedListOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/list/CommaSeparatedListOutputParser)：将模型输出解析为逗号分隔的列表。
- <span id="member-ListOutputParser-5"></span>[`ListOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/list/ListOutputParser)：将模型输出解析为列表。
- <span id="member-MarkdownListOutputParser-6"></span>[`MarkdownListOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/list/MarkdownListOutputParser)：解析 Markdown 列表。
- <span id="member-NumberedListOutputParser-7"></span>[`NumberedListOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/list/NumberedListOutputParser)：解析编号列表。
- <span id="member-JsonOutputKeyToolsParser-8"></span>[`JsonOutputKeyToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser)：从 OpenAI 的响应中解析工具调用。
- <span id="member-JsonOutputToolsParser-9"></span>[`JsonOutputToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser)：从 OpenAI 的响应中解析工具调用。
- <span id="member-PydanticToolsParser-10"></span>[`PydanticToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser)：从 OpenAI 的响应中解析工具调用。
- <span id="member-PydanticOutputParser-11"></span>[`PydanticOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/pydantic/PydanticOutputParser)：使用 Pydantic 模型解析输出。
- <span id="member-StrOutputParser-12"></span>[`StrOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/string/StrOutputParser)：从模型输出中提取文本并返回字符串。
- <span id="member-BaseCumulativeTransformOutputParser-13"></span>[`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-BaseTransformOutputParser-14"></span>[`BaseTransformOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseTransformOutputParser)：可处理流式输入的输出解析器基类。
- <span id="member-XMLOutputParser-15"></span>[`XMLOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/xml/XMLOutputParser)：将输出按 XML 格式解析。

## 子模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/output_parsers/base)：语言模型输出解析器的基础接口。
- <span id="member-format_instructions-1"></span>[`format_instructions`](https://reference.langchain.com/python/langchain-core/output_parsers/format_instructions)：语言模型输出的格式说明。
- <span id="member-pydantic-2"></span>[`pydantic`](https://reference.langchain.com/python/langchain-core/output_parsers/pydantic)：基于 Pydantic 的输出解析器。
- <span id="member-openai_functions-3"></span>[`openai_functions`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions)：解析 OpenAI 函数调用输出的解析器。
- <span id="member-xml-4"></span>[`xml`](https://reference.langchain.com/python/langchain-core/output_parsers/xml)：用于 XML 格式的输出解析器。
- <span id="member-openai_tools-5"></span>[`openai_tools`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools)：解析 OpenAI 工具调用输出的工具。
- <span id="member-string-6"></span>[`string`](https://reference.langchain.com/python/langchain-core/output_parsers/string)：字符串输出解析器。
- <span id="member-list-7"></span>[`list`](https://reference.langchain.com/python/langchain-core/output_parsers/list)：用于列表输出的解析器。
- <span id="member-json-8"></span>[`json`](https://reference.langchain.com/python/langchain-core/output_parsers/json)：用于 JSON 输出的解析器。
- <span id="member-transform-9"></span>[`transform`](https://reference.langchain.com/python/langchain-core/output_parsers/transform)：可处理流式输入的输出解析器基类。
