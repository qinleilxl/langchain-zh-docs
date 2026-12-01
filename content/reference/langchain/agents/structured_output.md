---
source: "https://reference.langchain.com/python/langchain/agents/structured_output"
title: "structured_output"
kind: "module"
descriptionZh: "定义智能体响应格式所需的策略和类型。"
qualifiedName: "langchain.agents.structured_output"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

定义智能体响应格式所需的策略和类型。

向 [`create_agent()`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 传入响应模式或输出策略，即可让智能体以结构化形式返回结果。

## 属性 {#properties}

- <span id="member-SchemaT-0"></span>[`SchemaT`](https://reference.langchain.com/python/langchain/agents/structured_output/SchemaT)：表示模式对应类型的类型变量。
- <span id="member-SchemaKind-1"></span>[`SchemaKind`](https://reference.langchain.com/python/langchain/agents/structured_output/SchemaKind)：模式类别的字面量类型。

## 类 {#classes}

- <span id="member-StructuredOutputError-0"></span>[`StructuredOutputError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputError)：结构化输出异常的基类。
- <span id="member-MultipleStructuredOutputsError-1"></span>[`MultipleStructuredOutputsError`](https://reference.langchain.com/python/langchain/agents/structured_output/MultipleStructuredOutputsError)：只预期一次结构化输出工具调用，却收到多次调用时抛出的异常。
- <span id="member-StructuredOutputValidationError-2"></span>[`StructuredOutputValidationError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError)：结构化输出工具调用的参数无法按模式解析时抛出的异常。
- <span id="member-ToolStrategy-3"></span>[`ToolStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy)：通过工具调用生成结构化输出。
- <span id="member-ProviderStrategy-4"></span>[`ProviderStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy)：使用模型提供商原生的结构化输出能力。
- <span id="member-OutputToolBinding-5"></span>[`OutputToolBinding`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding)：保存通过工具调用生成结构化输出所需的元数据。
- <span id="member-ProviderStrategyBinding-6"></span>[`ProviderStrategyBinding`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding)：保存处理提供商原生结构化输出所需的元数据。
- <span id="member-AutoStrategy-7"></span>[`AutoStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/AutoStrategy)：自动选择适合当前模型的结构化输出策略。

## 类型别名 {#type-aliases}

- <span id="member-ResponseFormat-0"></span>[`ResponseFormat`](https://reference.langchain.com/python/langchain/agents/structured_output/ResponseFormat)：所有受支持的结构化输出策略的联合类型。

## 相关文档 {#related-docs}

- [结构化输出](/docs/structured-output/)
