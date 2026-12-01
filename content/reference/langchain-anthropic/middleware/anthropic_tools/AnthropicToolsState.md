---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState"
title: "AnthropicToolsState"
kind: "class"
descriptionZh: "Anthropic 文本编辑器和记忆工具使用的状态架构。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.AnthropicToolsState"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L86"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 文本编辑器和记忆工具使用的状态架构。


## 签名 {#signature}


~~~python
AnthropicToolsState()
~~~


## 继承 {#extends}

- `AgentState`

## 属性 {#properties}

- <span id="member-text_editor_files-0"></span>[`text_editor_files: NotRequired[Annotated[dict[str, FileData], files_reducer]]Virtual file system for text editor tools.`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState/text_editor_files)
- <span id="member-memory_files-1"></span>[`memory_files: NotRequired[Annotated[dict[str, FileData], files_reducer]]Virtual file system for memory tools.`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState/memory_files)
