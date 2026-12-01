---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware/wrap_model_call"
title: "wrap_model_call"
kind: "method"
descriptionZh: "将父类提供的 Shell 工具替换为 Claude 的 Bash 工具描述。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.bash.ClaudeBashToolMiddleware.wrap_model_call"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/bash.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

将父类提供的 Shell 工具替换为 Claude 的 Bash 工具描述。


## 签名 {#signature}


~~~python
wrap_model_call(
    self,
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse],
) -> ModelResponse
~~~


## 相关指南 {#related-docs}

- [通过交接构建客户支持智能体](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [CopilotKit 集成](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
