---
source: https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse
title: ExtendedModelResponse
kind: class
descriptionZh: 将模型响应和可选的图状态更新合并为一个返回对象，供模型包装钩子使用。
qualifiedName: langchain.agents.middleware.types.ExtendedModelResponse
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L292
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
ExtendedModelResponse(
    model_response: ModelResponse[ResponseT],
    command: Command[Any] | None = None,
)
```

## 构造方法 {#member-__init__-0}

在 `wrap_model_call` 中把模型响应与 `Command` 一起返回。该命令在模型节点完成后作为额外状态更新应用。若字段配置了归约器（如 `messages` 上的 `add_messages`），命令中的消息和模型消息按归约规则合并，不会把模型响应消息列表整体替换。没有归约器的字段发生冲突时，外层中间件的命令会覆盖内层更新。

## 属性 {#properties}

### `model_response` {#member-model_response-0}

必需的 `ModelResponse[ResponseT]`，包含模型返回的结果。

### `command` {#member-command-1}

默认 `None`。可选的 `Command[Any]`，用于给模型节点附加一次状态更新。
