---
source: https://reference.langchain.com/python/langchain/agents
title: 智能体
kind: module
descriptionZh: 查阅创建智能体的入口、智能体状态、结构化输出策略和常用中间件钩子。
sourceDate: 2026-11-14
status: translated
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

<!-- reference-category -->

> **参考文档**
>
> 本页提供**智能体的 API 参考**。概念、教程和用法示例请参阅[智能体指南](/docs/agents/)。

## 类 {#section-classes}

- [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义智能体的状态结构。
- [`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：保存智能体发给模型的请求信息。
- [`ToolStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy)：通过工具调用获取模型的结构化响应。
- [`ProviderStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy)：使用模型提供商原生的结构化输出能力。
- [`AutoStrategy`](https://reference.langchain.com/python/langchain/agents/structured_output/AutoStrategy)：根据模型能力自动选择结构化输出策略。

## 函数 {#section-functions}

- [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：创建一个智能体图，循环执行模型请求的工具调用，直到满足停止条件。
- [`before_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_model)：使用 `before_model` 钩子动态创建中间件的装饰器。
- [`after_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_model)：使用 `after_model` 钩子动态创建中间件的装饰器。
- [`wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call)：将接收处理器回调的函数包装为带有 `wrap_model_call` 钩子的中间件，可拦截模型调用、重试、处理错误或改写模型响应。
- [`wrap_tool_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call)：将接收处理器回调的函数包装为带有 `wrap_tool_call` 钩子的中间件，可拦截工具调用、重试、监控执行或改写结果；异步钩子名为 `awrap_tool_call`。

## 类型 {#section-types}

- [`ResponseFormat`](https://reference.langchain.com/python/langchain/agents/structured_output/ResponseFormat)：涵盖所有受支持的响应格式策略的联合类型。
