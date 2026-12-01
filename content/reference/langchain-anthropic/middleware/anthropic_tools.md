---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools"
title: "anthropic_tools"
kind: "module"
descriptionZh: "Anthropic 文本编辑器和记忆工具的中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 文本编辑器和记忆工具的中间件。

本模块通过无需指定架构的工具定义和工具调用拦截，在客户端实现 Anthropic 的文本编辑器和记忆工具。


## 属性 {#properties}

- <span id="member-TEXT_EDITOR_TOOL_TYPE-0"></span>[`TEXT_EDITOR_TOOL_TYPE: str`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/TEXT_EDITOR_TOOL_TYPE)
- <span id="member-TEXT_EDITOR_TOOL_NAME-1"></span>[`TEXT_EDITOR_TOOL_NAME: str`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/TEXT_EDITOR_TOOL_NAME)
- <span id="member-MEMORY_TOOL_TYPE-2"></span>[`MEMORY_TOOL_TYPE: str`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/MEMORY_TOOL_TYPE)
- <span id="member-MEMORY_TOOL_NAME-3"></span>[`MEMORY_TOOL_NAME: str`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/MEMORY_TOOL_NAME)
- <span id="member-MEMORY_SYSTEM_PROMPT-4"></span>[`MEMORY_SYSTEM_PROMPT: str`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/MEMORY_SYSTEM_PROMPT)

## 方法 {#methods}

- <span id="member-files_reducer-0"></span>[`files_reducer()`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/files_reducer)

## 类

- <span id="member-FileData-0"></span>[`FileData`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData)
- <span id="member-AnthropicToolsState-1"></span>[`AnthropicToolsState`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState)
- <span id="member-StateClaudeTextEditorMiddleware-2"></span>[`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware)
- <span id="member-StateClaudeMemoryMiddleware-3"></span>[`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware)
- <span id="member-FilesystemClaudeTextEditorMiddleware-4"></span>[`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware)
- <span id="member-FilesystemClaudeMemoryMiddleware-5"></span>[`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware)
