---
source: "https://reference.langchain.com/python/langchain/agents/factory"
title: "factory"
kind: "module"
descriptionZh: "创建支持中间件的智能体。"
qualifiedName: "langchain.agents.factory"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

创建支持中间件的智能体。

本模块负责把模型、工具和中间件组装成智能体图。应用代码通常通过 `langchain.agents` 导入 [`create_agent()`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。

## 属性与常量 {#properties}

- <span id="member-JumpTo-0"></span>[`JumpTo`](https://reference.langchain.com/python/langchain/agents/middleware/types/JumpTo)：表示中间件可以跳转到的目标。
- <span id="member-ResponseT-1"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量。
- <span id="member-StateT_co-2"></span>[`StateT_co`](https://reference.langchain.com/python/langchain/agents/middleware/types/StateT_co)：表示智能体状态类型的协变类型变量。
- <span id="member-STRUCTURED_OUTPUT_ERROR_TEMPLATE-3"></span>[`STRUCTURED_OUTPUT_ERROR_TEMPLATE`](https://reference.langchain.com/python/langchain/agents/factory/STRUCTURED_OUTPUT_ERROR_TEMPLATE)：结构化输出重试时使用的默认错误消息模板。
- <span id="member-DYNAMIC_TOOL_ERROR_TEMPLATE-4"></span>[`DYNAMIC_TOOL_ERROR_TEMPLATE`](https://reference.langchain.com/python/langchain/agents/factory/DYNAMIC_TOOL_ERROR_TEMPLATE)：中间件添加了无法执行的工具时使用的错误消息模板。
- <span id="member-FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT-5"></span>[`FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT`](https://reference.langchain.com/python/langchain/agents/factory/FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT)：用于识别支持原生结构化输出的模型的后备匹配规则。

## 函数 {#methods}

- <span id="member-init_chat_model-0"></span>[`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：根据模型标识初始化聊天模型，由聊天模型模块提供。
- <span id="member-create_agent-1"></span>[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：创建能够循环调用工具的智能体图。

## 类与类型 {#classes}

- <span id="member-SubagentTransformer-0"></span>[`SubagentTransformer`](https://reference.langchain.com/python/langchain/agents/_subagent_transformer/SubagentTransformer)：处理子智能体流式事件的转换器。
- <span id="member-AgentMiddleware-1"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：智能体中间件的基类。
- <span id="member-AgentState-2"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：记录智能体状态的类型。
- <span id="member-ExtendedModelResponse-3"></span>[`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)：包含模型响应及可选命令的中间件返回值。
- <span id="member-InputAgentState-4"></span>[`InputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/InputAgentState)：智能体图的输入状态。
- <span id="member-ModelRequest-5"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：发送给模型的请求。
- <span id="member-ModelResponse-6"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型调用的响应。
- <span id="member-OmitFromSchema-7"></span>[`OmitFromSchema`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromSchema)：标记应从输入或输出模式省略的字段。
- <span id="member-OutputAgentState-8"></span>[`OutputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState)：智能体图的输出状态。
- <span id="member-AutoStrategy-9"></span>[`AutoStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/AutoStrategy)：自动选择结构化输出策略。
- <span id="member-MultipleStructuredOutputsError-10"></span>[`MultipleStructuredOutputsError`](https://reference.langchain.com/python/langchain/agents/structured_output/MultipleStructuredOutputsError)：预期只有一次结构化输出工具调用，却收到多次调用时抛出的异常。
- <span id="member-OutputToolBinding-11"></span>[`OutputToolBinding`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding)：保存通过工具调用生成结构化输出所需的元数据。
- <span id="member-ProviderStrategy-12"></span>[`ProviderStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy)：使用模型提供商原生的结构化输出能力。
- <span id="member-ProviderStrategyBinding-13"></span>[`ProviderStrategyBinding`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding)：保存处理提供商原生结构化输出所需的元数据。
- <span id="member-StructuredOutputError-14"></span>[`StructuredOutputError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputError)：结构化输出异常的基类。
- <span id="member-StructuredOutputValidationError-15"></span>[`StructuredOutputValidationError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError)：结构化输出工具调用的参数无法按模式解析时抛出的异常。
- <span id="member-ToolStrategy-16"></span>[`ToolStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy)：通过工具调用生成结构化输出。

## 类型别名 {#type-aliases}

- <span id="member-ResponseFormat-0"></span>[`ResponseFormat`](https://reference.langchain.com/python/langchain/agents/structured_output/ResponseFormat)：所有受支持的结构化输出策略的联合类型。
