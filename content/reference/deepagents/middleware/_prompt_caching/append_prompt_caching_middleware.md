---
source: https://reference.langchain.com/python/deepagents/middleware/_prompt_caching/append_prompt_caching_middleware
title: append_prompt_caching_middleware
kind: function
descriptionZh: 向列表末尾追加各模型提供商的提示词缓存中间件。
qualifiedName: deepagents.middleware._prompt_caching.append_prompt_caching_middleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_prompt_caching.py#L117
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

向列表末尾追加各模型提供商的提示词缓存中间件。Anthropic 的中间件在模型请求确实使用 Anthropic 时才加载实现；如果安装了相应集成，也追加 Amazon Bedrock 和 Fireworks 的缓存中间件。

## 签名 {#signature}

```python
append_prompt_caching_middleware(
    middleware: list[AgentMiddleware[Any, Any, Any]],
) -> None
```

## 参数 {#parameters}

- `middleware`：要就地追加中间件的列表。

## 返回值 {#returns}

修改原列表，不返回值（`None`）。
