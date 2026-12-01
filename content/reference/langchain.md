---
source: https://reference.langchain.com/python/langchain
title: langchain
kind: package
descriptionZh: LangChain 的 Python 主包，提供构建智能体、初始化聊天模型和配置中间件的入口。
qualifiedName: langchain
version: 1.5.0
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

`langchain` 是构建 LangChain 应用的主要入口。用它创建智能体、初始化聊天模型、配置工具和中间件；消息、模型和工具等底层接口则由 [`langchain-core`](https://reference.langchain.com/python/langchain-core) 提供。

此页是模块导读。下面列出本批已收录的中文条目；它不是 `langchain` 的完整符号表。

## 智能体 {#agents}

- [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：从模型、工具和系统提示词创建智能体，返回可调用的图。
- [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：描述智能体运行时的状态字段。希望弄清调用和流式输出的区别时，可结合 [智能体指南](/docs/agents/) 阅读。

## 聊天模型 {#chat-models}

- [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：从供应商和模型名称初始化聊天模型。安装对应供应商的软件包后，再按 [模型指南](/docs/models/) 配置凭据。

## 中间件 {#middleware}

- [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)：在消息历史达到设定阈值时总结较早的对话。
- [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)：让智能体维护待办列表。想比较更多策略时，可查看 [内置中间件指南](/docs/middleware/built-in/)。

## MCP {#mcp}

- [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter)：把 MCP 服务器的工具能力接入 LangChain。
- [`MCPAdapter.list_tools`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter/list_tools)：异步获取工具列表，供智能体使用。实际用法见 [MCP 指南](/docs/mcp/index/)。
