---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/MultipleStructuredOutputsError"
title: "MultipleStructuredOutputsError"
kind: "class"
descriptionZh: "仅预期一次结构化输出工具调用，而模型返回了多次调用时抛出此异常。"
qualifiedName: "langchain.agents.structured_output.MultipleStructuredOutputsError"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L43"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

仅预期一次结构化输出工具调用，而模型返回了多次调用时抛出此异常。

## 签名 {#signature}

```python
MultipleStructuredOutputsError(
    self,
    tool_names: list[str],
    ai_message: AIMessage,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tool_names"></span>`tool_names` | `list[str]` | 是 | 模型为返回结构化输出而调用的工具名称列表。 |
| <span id="ai_message"></span>`ai_message` | `AIMessage` | 是 | 包含这些多余工具调用的模型消息。 |

## 基类 {#extends}

- [`StructuredOutputError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputError)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    tool_names: list[str],
    ai_message: AIMessage,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `tool_names` | `list[str]` |
| `ai_message` | `AIMessage` |

## 属性 {#properties}

- <span id="member-tool_names-0"></span>[`tool_names`](https://reference.langchain.com/python/langchain/agents/structured_output/MultipleStructuredOutputsError/tool_names)：模型为返回结构化输出而调用的工具名称列表。
- <span id="member-ai_message-1"></span>[`ai_message`](https://reference.langchain.com/python/langchain/agents/structured_output/MultipleStructuredOutputsError/ai_message)：包含这些多余工具调用的模型消息。

## 相关文档 {#related-docs}

- [结构化输出](/docs/structured-output/)
