---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware"
title: "Middleware"
kind: "module"
descriptionZh: "面向 Anthropic Claude 模型的 LangChain 专用中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

面向 Anthropic Claude 模型的 LangChain 专用中间件。

## 概览 {#section-overview}

本页是 Anthropic 中间件的接口参考。概念说明、教程和示例见 [Anthropic 中间件中文指南](/sections/integrations/middleware/anthropic/)。

适用于 Anthropic Claude 模型的专用中间件：

| 类 | 说明 |
| --- | --- |
| [`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware) | 缓存重复的提示词前缀，以降低成本。 |
| [`ClaudeBashToolMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware) | 通过本地命令执行提供 Claude 原生 Bash 工具。 |
| [`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware) | 提供 Claude 的文本编辑器，用于编辑保存在状态中的文件。 |
| [`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware) | 提供 Claude 的文本编辑器，用于编辑文件系统中的文件。 |
| [`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware) | 提供 Claude 的记忆工具，用状态持久保存智能体记忆。 |
| [`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware) | 提供 Claude 的记忆工具，用文件系统持久保存智能体记忆。 |
| [`StateFileSearchMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware) | 提供基于状态的文件系统搜索工具。 |

## 类 {#section-classes}

- [`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware)：通过缓存对话前缀优化 Anthropic 模型的 API 用量。
- [`ClaudeBashToolMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware)：向模型提供 Anthropic 原生 Bash 工具的中间件。
- [`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware)：基于状态的文本编辑器工具中间件。
- [`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware)：基于文件系统的文本编辑器工具中间件。
- [`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware)：基于状态的记忆工具中间件。
- [`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware)：基于文件系统的记忆工具中间件。
- [`StateFileSearchMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware)：为存储在状态中的文件提供 Glob 和 Grep 搜索。
