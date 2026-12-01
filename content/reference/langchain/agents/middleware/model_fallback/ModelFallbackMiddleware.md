---
source: https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware
title: ModelFallbackMiddleware
kind: class
descriptionZh: 主模型调用失败时，按所给顺序尝试备用聊天模型。
qualifiedName: langchain.agents.middleware.model_fallback.ModelFallbackMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_fallback.py#L342
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
ModelFallbackMiddleware(
    first_model: str | BaseChatModel,
    *additional_models: str | BaseChatModel,
)
```

## 参数 {#parameters}

### `first_model` {#first_model}

必填。首个备用模型，接受模型标识或 `BaseChatModel` 实例。智能体主模型由 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 指定。

### `*additional_models` {#additional_models}

可选。按优先顺序传入更多备用模型；不传时没有其他候选项。

## 工作方式 {#description}

主模型调用失败后，按配置顺序尝试备用模型，直到成功或候选项用尽。不同提供方的备用模型也要安装对应集成包并配置凭据。如果智能体要使用工具或结构化输出，配置时要确认各模型均支持这些功能。

## 成员 {#properties}

### `models` {#member-models-0}

备用聊天模型的有序列表。

## 示例 {#examples}

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelFallbackMiddleware

agent = create_agent(
    "openai:gpt-5.5",
    middleware=[ModelFallbackMiddleware(
        "anthropic:claude-sonnet-4-5-20250929",
        "openai:gpt-5-mini",
    )],
)
reply = agent.invoke({"messages": [{"role": "user", "content": "请介绍你能做什么。"}]})
```

本页覆盖构造参数和主要属性；同步和异步的模型包装钩子见英文原文。
