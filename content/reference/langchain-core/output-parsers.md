---
source: "https://reference.langchain.com/python/langchain-core/output-parsers"
title: "输出解析器"
kind: "module"
descriptionZh: "查阅 LangChain Core 的输出解析器，将模型输出解析为 JSON、Pydantic 对象、XML 或列表。"
qualifiedName: "langchain_core.output_parsers"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

查阅 LangChain Core 的输出解析器，将模型输出解析为 JSON、Pydantic 对象、XML 或列表。 也可查阅 [`output_parsers` 模块参考](https://reference.langchain.com/python/langchain-core/output_parsers)。

## 类 {#section-classes}

- [`JsonOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/json/JsonOutputParser)：将大语言模型的调用输出解析为 JSON 对象。如果不使用函数调用，这是获取结构化数据时较为可靠的输出解析器。在流式模式中，它会逐步产出包含目前已收到的所有键的部分 JSON 对象。
- [`JsonOutputKeyToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser)：从 OpenAI 的响应中解析工具调用。
- [`PydanticToolsParser`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser)：从 OpenAI 的响应中解析工具调用。
- [`XMLOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/xml/XMLOutputParser)：将输出按 XML 格式解析。返回以标签组织的字典。
- [`CommaSeparatedListOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/list/CommaSeparatedListOutputParser)：将模型输出解析为逗号分隔的列表。
- [`BaseOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser)：用于解析大语言模型调用输出的基类。输出解析器可将语言模型的响应转换为结构化结果。
- [`BaseLLMOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser)：用于解析模型输出的抽象基类。
