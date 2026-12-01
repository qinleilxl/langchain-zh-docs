---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/MEMORY_SYSTEM_PROMPT"
title: "MEMORY_SYSTEM_PROMPT"
kind: "attribute"
descriptionZh: "供 Anthropic 记忆工具注入的默认系统提示词。它要求模型先查看记忆目录，在任务进行时记录进度，以便上下文重置后恢复。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.MEMORY_SYSTEM_PROMPT"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

供 Anthropic 记忆工具注入的默认系统提示词。它要求模型先查看记忆目录，在任务进行时记录进度，以便上下文重置后恢复。


## 签名 {#signature}


~~~python
MEMORY_SYSTEM_PROMPT = 'IMPORTANT: ALWAYS VIEW YOUR MEMORY DIRECTORY BEFORE DOING ANYTHING ELSE.\nMEMORY PROTOCOL:\n1. Use the `view` command of your `memory` tool to check for earlier progress.\n2. ... (work on the task) ...\n   - As you make progress, record status / progress / thoughts etc in your memory.\nASSUME INTERRUPTION: Your context window might be reset at any moment, so you risk losing any progress that is not recorded in your memory directory.'
~~~
