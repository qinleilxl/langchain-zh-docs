---
source: https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware
title: AnthropicPromptCachingMiddleware
kind: class
descriptionZh: 通过缓存对话前缀优化 Anthropic 模型的 API 用量。
status: translated
qualifiedName: langchain_anthropic.middleware.prompt_caching.AnthropicPromptCachingMiddleware
version: 1.7.10
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/prompt_caching.py#L47
licenseSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE
---

提示词缓存中间件。

通过为 Anthropic 模型缓存对话前缀，优化 API 用量。

需要同时安装 `langchain` 和 `langchain-anthropic` 两个软件包。

此中间件会标记智能体中的固定内容，并通过 `model_settings` 传递 `cache_control`：

- **系统消息**：为系统消息的最后一个内容块加上 `cache_control`，以便缓存不变的系统提示词。
- **工具**：为最后一个工具定义加上 `cache_control`。工具定义作为一个连续的块发送，因此结尾的一个断点就能让整组工具跨对话轮次复用缓存。
- **`model_settings`**：将 `cache_control` 传给聊天模型。聊天模型或提供商会在发起请求时，正确处理消息末尾的内容并应用提供商特有的逻辑。

如需了解详情，请参阅 [Anthropic 提示词缓存文档](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)。


## 签名 {#signature}



```python
AnthropicPromptCachingMiddleware(
    self,
    type: Literal['ephemeral'] = 'ephemeral',
    ttl: Literal['5m', '1h'] = '5m',
    min_messages_to_cache: int = 0,
    unsupported_model_behavior: Literal['ignore', 'warn', 'raise'] = 'warn',
)
```


## 参数 {#parameters}


| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| <span id="type"></span>`type` | `Literal['ephemeral']` | 否 | 缓存类型，仅支持 `'ephemeral'`。默认：`'ephemeral'`。 |
| <span id="ttl"></span>`ttl` | `Literal['5m', '1h']` | 否 | 缓存有效期，仅支持 `'5m'` 和 `'1h'`。默认：`'5m'`。 |
| <span id="min_messages_to_cache"></span>`min_messages_to_cache` | `int` | 否 | 启用缓存所需的最少消息数。默认：`0`。 |
| <span id="unsupported_model_behavior"></span>`unsupported_model_behavior` | `Literal['ignore', 'warn', 'raise']` | 否 | 决定如何处理不支持的模型：`'ignore'` 忽略该情况并在不使用缓存的情况下继续；`'warn'` 向用户发出警告并在不使用缓存的情况下继续；`'raise'` 抛出异常并停止智能体。默认：`'warn'`。 |


## 继承 {#extends}


- `AgentMiddleware`


## 构造函数 {#constructors}




```python
__init__(
    self,
    type: Literal['ephemeral'] = 'ephemeral',
    ttl: Literal['5m', '1h'] = '5m',
    min_messages_to_cache: int = 0,
    unsupported_model_behavior: Literal['ignore', 'warn', 'raise'] = 'warn',
) -> None
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['ephemeral']` |
| `ttl` | `Literal['5m', '1h']` |
| `min_messages_to_cache` | `int` |
| `unsupported_model_behavior` | `Literal['ignore', 'warn', 'raise']` |



## 属性 {#properties}


- <span id="member-trace_policy-0"></span>[`trace_policy: _TRACE_POLICY`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/trace_policy)
- <span id="member-type-1"></span>[`type: type`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/type)
- <span id="member-ttl-2"></span>[`ttl: ttl`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/ttl)
- <span id="member-min_messages_to_cache-3"></span>[`min_messages_to_cache: min_messages_to_cache`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/min_messages_to_cache)
- <span id="member-unsupported_model_behavior-4"></span>[`unsupported_model_behavior: unsupported_model_behavior`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/unsupported_model_behavior)


## 方法 {#methods}


- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/wrap_model_call)
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware/awrap_model_call)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/prompt_caching.py#L47)

## 相关指南 {#related-docs}

- [Anthropic middleware integration](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
