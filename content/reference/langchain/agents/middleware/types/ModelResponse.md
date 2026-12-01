---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse"
title: "ModelResponse"
qualifiedName: "langchain.agents.middleware.types.ModelResponse"
descriptionZh: "模型执行结果，包含消息和可选的结构化输出。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L274"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型执行结果，包含消息和可选的结构化输出。

结果通常只含一条 `AIMessage`；如果模型借助工具生成结构化输出，还可能包含一条 `ToolMessage`。

## 签名 {#signature}

```python
ModelResponse(result: list[BaseMessage], structured_response: ResponseT | None=None)
```

## 继承关系 {#extends}

- `Generic[ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    result: list[BaseMessage],
    structured_response: ResponseT | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `result` | `list[BaseMessage]` |
| `structured_response` | `ResponseT \| None` |

## 类型参数 {#type-parameters}

- `ResponseT`：结构化响应的类型。未指定时默认为 `Any`。

## 属性 {#properties}

- <span id="member-result-0"></span>[`result`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse/result)：模型调用生成的消息列表。
- <span id="member-structured_response-1"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse/structured_response)：指定 `response_format` 时为解析后的结构化输出，否则为 `None`。

## 相关指南 {#related-docs}

- [使用按需技能构建 SQL 助手](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant)
- [使用任务交接构建客户支持应用](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [任务交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
