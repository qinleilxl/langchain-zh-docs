---
source: "https://reference.langchain.com/python/langchain-anthropic"
title: "langchain-anthropic"
kind: "package"
descriptionZh: "langchain-anthropic 是 LangChain 的 Claude（Anthropic）集成包。"
status: "translated"
qualifiedName: "langchain_anthropic"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/pyproject.toml"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

`langchain-anthropic` 是 LangChain 的 Claude（Anthropic）集成包。

## 说明 {#section-description}

[PyPI 版本记录](https://pypi.org/project/langchain-anthropic/#history) · [MIT 许可](https://opensource.org/licenses/MIT) · [下载统计](https://pypistats.org/packages/langchain-anthropic)

## 主要接口 {#modules}

使用方法见 [Anthropic 集成指南](https://docs.langchain.com/oss/python/integrations/providers/anthropic)。本参考由接口定义自动生成，主要说明有哪些接口及其组成；完整教程和概念说明见指南。

- [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic)：Anthropic 的 Claude 聊天模型。
- [`AnthropicLLM`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM)：旧版 Anthropic 文本补全模型。
- [中间件](https://reference.langchain.com/python/langchain-anthropic/middleware)：面向 Claude 模型的 Anthropic 专用中间件。

## 类 {#section-classes}

- [`ToolsOutputParser`](https://reference.langchain.com/python/langchain-anthropic/output_parsers/ToolsOutputParser)：解析工具调用输出的解析器。
- [`AnthropicTool`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool)：Anthropic 自定义工具的定义。
- [`AnthropicContextOverflowError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicContextOverflowError)：输入超出 Anthropic 模型的上下文上限时引发的 `BadRequestError`。
- [`AnthropicAuthenticationError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicAuthenticationError)：Anthropic 身份验证失败，在 LangChain 中归类为模型身份验证错误。
- [`AnthropicPermissionDeniedError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicPermissionDeniedError)：Anthropic 拒绝访问，在 LangChain 中归类为模型权限错误。
- [`AnthropicInvalidRequestError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicInvalidRequestError)：Anthropic 请求无效，在 LangChain 中归类为模型请求错误。
- [`AnthropicModelNotFoundError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicModelNotFoundError)：Anthropic 找不到所请求的模型，在 LangChain 中归类为模型未找到错误。
- [`AnthropicRateLimitError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicRateLimitError)：Anthropic 请求达到速率限制，在 LangChain 中归类为模型限流错误。
- [`AnthropicAPIError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicAPIError)：Anthropic 服务端错误，在 LangChain 中归类为模型 API 错误。
- [`AnthropicOverloadedError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicOverloadedError)：Anthropic 服务过载（HTTP 529），在 LangChain 中归类为模型 API 错误。
- [`AnthropicConnectionError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicConnectionError)：Anthropic 连接失败，在 LangChain 中归类为模型连接错误。
- [`AnthropicTimeoutError`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTimeoutError)：Anthropic 请求超时，在 LangChain 中归类为模型超时错误。
- [`ChatAnthropic`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic)：Anthropic Claude 聊天模型及其示例、属性和方法。
- [`FileData`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData)：用于存储文件内容的数据结构。
- [`AnthropicToolsState`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState)：Anthropic 文本编辑器和记忆工具使用的状态架构。
- [`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware)：基于状态的文本编辑器工具中间件。
- [`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware)：基于状态的记忆工具中间件。
- [`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware)：基于文件系统的文本编辑器工具中间件。
- [`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware)：基于文件系统的记忆工具中间件。
- [`StateFileSearchMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware)：为存储在状态中的文件提供 Glob 和 Grep 搜索。
- [`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware)：通过缓存对话前缀优化 Anthropic 模型的 API 用量。
- [`ClaudeBashToolMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware)：向模型提供 Anthropic 原生 Bash 工具的中间件。
- [`AnthropicLLM`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM)：Anthropic 的旧版文本补全大语言模型。

## 函数 {#section-functions}

- [`extract_tool_calls()`](https://reference.langchain.com/python/langchain-anthropic/output_parsers/extract_tool_calls)：从内容块列表中提取工具调用。
- [`get_system_message()`](https://reference.langchain.com/python/langchain-anthropic/experimental/get_system_message)：生成用于描述可用工具的系统消息。
- [`convert_to_anthropic_tool()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/convert_to_anthropic_tool)：将工具对象转换为 Anthropic 工具定义。
- [`files_reducer()`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/files_reducer)：合并文件更新的自定义归约函数（reducer）。
- [`file_tool()`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/_StateClaudeFileToolMiddleware/__init__/file_tool)：在虚拟文件系统上执行文件操作。
- [`file_tool()`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/_FilesystemClaudeFileToolMiddleware/__init__/file_tool)：在文件系统上执行文件操作。
- [`glob_search()`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/__init__/glob_search)：快速按路径模式查找文件的工具，适用于任意规模的代码库。
- [`grep_search()`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/__init__/grep_search)：快速搜索文件内容的工具，适用于任意规模的代码库。

## 模块 {#section-modules}

- [`langchain_anthropic`](https://reference.langchain.com/python/langchain-anthropic/langchain_anthropic)：此模块是 LangChain 的 Claude（Anthropic）集成包入口，导出聊天模型、旧版文本补全模型和工具转换函数。
- [`output_parsers`](https://reference.langchain.com/python/langchain-anthropic/output_parsers)：Anthropic 工具调用的输出解析器。
- [`llms`](https://reference.langchain.com/python/langchain-anthropic/llms)：Anthropic 大语言模型封装。聊天模型位于 `chat_models.py`。
- [`experimental`](https://reference.langchain.com/python/langchain-anthropic/experimental)：为 Anthropic 聊天模型提供实验性工具调用支持。
- [`chat_models`](https://reference.langchain.com/python/langchain-anthropic/chat_models)：提供面向 Anthropic Claude 的聊天模型接口。
- [`data`](https://reference.langchain.com/python/langchain-anthropic/data)：模型配置档案数据。请在 `profile_augmentations.toml` 中修改这些数据。
- [`middleware`](https://reference.langchain.com/python/langchain-anthropic/middleware)：面向 Anthropic Claude 模型的 LangChain 专用中间件。
- [`anthropic_tools`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools)：Anthropic 文本编辑器和记忆工具的中间件。
- [`file_search`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search)：用于 Anthropic 文本编辑器和记忆工具的文件搜索中间件。
- [`prompt_caching`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching)：Anthropic 提示词缓存中间件。
- [`bash`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash)：面向 Claude Bash 工具的 Anthropic 专用中间件。
