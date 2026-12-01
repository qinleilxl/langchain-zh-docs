---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/AnthropicToolsState/text_editor_files"
title: "text_editor_files"
kind: "attribute"
descriptionZh: "文本编辑器工具使用的虚拟文件系统。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.AnthropicToolsState.text_editor_files"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

文本编辑器工具使用的虚拟文件系统。


## 签名 {#signature}


~~~python
text_editor_files: NotRequired[Annotated[dict[str, FileData], files_reducer]]
~~~
