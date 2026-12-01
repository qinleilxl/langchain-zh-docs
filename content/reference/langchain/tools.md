---
source: https://reference.langchain.com/python/langchain/tools
title: 工具
kind: module
descriptionZh: 查看定义、执行和管理 LangChain 工具的常用 Python API。
qualifiedName: langchain.tools
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 概览 {#section-overview}

工具是模型可以请求调用的 Python 函数或其他操作。用 `@tool` 声明输入类型，工具说明会帮助模型判断何时调用。直接使用聊天模型绑定工具时，模型仅返回调用请求；通过 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 传入工具时，智能体图会执行调用并把结果送回模型。

## 常用入口 {#section-classes}

- [`tool`](https://reference.langchain.com/python/langchain-core/tools/convert/tool)：将函数或 Runnable 转为工具。
- [`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)：工具接口基类。
- [`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)：使用结构化参数的工具。
- [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter)：将 MCP 服务上的工具转换为 LangChain 异步工具。

### `ToolRuntime` {#langchain.tools.ToolRuntime}

工具函数声明 `runtime: ToolRuntime` 后，执行器会自动注入图状态、运行上下文、配置、工具调用 ID 等数据，无需把这个参数提供给模型。可通过 `from langchain.tools import ToolRuntime` 导入。其实现和字段见 [`ToolRuntime` API](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。

本页是常用工具 API 索引。完整符号列表和其他条目请参阅英文原文；从头了解工具请读[中文工具指南](/docs/tools/)。
