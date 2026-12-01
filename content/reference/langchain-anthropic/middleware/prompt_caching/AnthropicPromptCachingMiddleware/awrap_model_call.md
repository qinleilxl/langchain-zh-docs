---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/awrap_model_call"
title: "awrap_model_call"
kind: "method"
descriptionZh: "修改模型请求以添加缓存控制块。这是异步版本。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.prompt_caching.AnthropicPromptCachingMiddleware.awrap_model_call"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/prompt_caching.py#L186"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

修改模型请求以添加缓存控制块。这是异步版本。


## 签名 {#signature}


~~~python
awrap_model_call(
    self,
    request: ModelRequest,
    handler: Callable[[ModelRequest], Awaitable[ModelResponse]],
) -> ModelCallResult
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="request"></span>`request` | `ModelRequest` | 是 | 可能需要修改的模型请求。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest], Awaitable[ModelResponse]]` | 是 | 用于执行模型请求的异步处理函数。 |

## 返回值 {#returns}


`ModelCallResult`

返回处理函数给出的模型响应。
