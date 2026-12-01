---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelChoice"
title: "ModelChoice"
qualifiedName: "langchain.agents.middleware.model_router.ModelChoice"
descriptionZh: "可供路由器选择的模型及其选择标准。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L35"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可供路由器选择的模型及其选择标准。

## 签名 {#signature}

```python
ModelChoice(model: str | BaseChatModel, criteria: JsonValue)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="model"></span>`model` | `str \| BaseChatModel` | 是 | LangChain 模型实例，或 `init_chat_model` 接受的模型字符串。 |
| <span id="criteria"></span>`criteria` | `JsonValue` | 是 | 说明此模型适合处理哪些任务。 |

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    model: str | BaseChatModel,
    criteria: JsonValue,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `model` | `str \| BaseChatModel` |
| `criteria` | `JsonValue` |

## 属性 {#properties}

- <span id="member-model-0"></span>[`model`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelChoice/model)：供路由器选用的聊天模型实例，或可由 `init_chat_model` 加载的模型字符串。
- <span id="member-criteria-1"></span>[`criteria`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelChoice/criteria)：说明模型擅长处理哪些任务的选择标准。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Google Gemini Decisions 集成](https://docs.langchain.com/oss/python/integrations/decision_models/google_generative_ai)
- [OpenAI Decisions 集成](https://docs.langchain.com/oss/python/integrations/decision_models/openai)
- [TypeSafe 集成](https://docs.langchain.com/oss/python/integrations/providers/typesafe)
