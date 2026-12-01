---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware/awrap_model_call"
title: "awrap_model_call"
kind: "method"
descriptionZh: "异步版本。将父类提供的 Shell 工具替换为 Claude 的 Bash 工具描述。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.bash.ClaudeBashToolMiddleware.awrap_model_call"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/bash.py#L71"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

异步版本。将父类提供的 Shell 工具替换为 Claude 的 Bash 工具描述。


## 签名 {#signature}


~~~python
awrap_model_call(
    self,
    request: ModelRequest,
    handler: Callable[[ModelRequest], Awaitable[ModelResponse]],
) -> ModelResponse
~~~
