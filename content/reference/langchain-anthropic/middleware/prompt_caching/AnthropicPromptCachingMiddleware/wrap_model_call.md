---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/wrap_model_call"
title: "wrap_model_call"
kind: "method"
descriptionZh: "修改模型请求以添加缓存控制块。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.prompt_caching.AnthropicPromptCachingMiddleware.wrap_model_call"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/prompt_caching.py#L167"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

修改模型请求以添加缓存控制块。


## 签名 {#signature}


~~~python
wrap_model_call(
    self,
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse],
) -> ModelCallResult
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="request"></span>`request` | `ModelRequest` | 是 | 可能需要修改的模型请求。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest], ModelResponse]` | 是 | 用于执行模型请求的处理函数。 |

## 返回值 {#returns}


`ModelCallResult`

返回处理函数给出的模型响应。


## 相关指南 {#related-docs}

- [通过交接构建客户支持智能体](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [CopilotKit 集成](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
