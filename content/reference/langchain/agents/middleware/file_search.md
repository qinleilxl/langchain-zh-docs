---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search"
title: "file_search"
qualifiedName: "langchain.agents.middleware.file_search"
descriptionZh: "面向 Anthropic 文本编辑器和记忆工具的文件搜索中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

面向 Anthropic 文本编辑器和记忆工具的文件搜索中间件。

此模块提供 glob 文件名匹配和 grep 内容搜索工具，可搜索状态或文件系统中存储的文件。

**说明：** 固定版本中，这个模块提供的 `FilesystemFileSearchMiddleware` 在配置的本地文件系统根目录下搜索；它不从智能体状态中加载文件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-FilesystemFileSearchMiddleware-2"></span>[`FilesystemFileSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware)：为智能体提供本地文件系统中的 Glob 和 Grep 搜索。
