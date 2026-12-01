---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError"
title: "StructuredOutputValidationError"
kind: "class"
descriptionZh: "结构化输出工具调用的参数无法按模式解析时抛出此异常。"
qualifiedName: "langchain.agents.structured_output.StructuredOutputValidationError"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L62"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

结构化输出工具调用的参数无法按模式解析时抛出此异常。

## 签名 {#signature}

```python
StructuredOutputValidationError(
    self,
    tool_name: str,
    source: Exception,
    ai_message: AIMessage,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="tool_name"></span>`tool_name` | `str` | 是 | 未能解析其参数的工具名称。 |
| <span id="source"></span>`source` | `Exception` | 是 | 导致结构化输出解析失败的原始异常。 |
| <span id="ai_message"></span>`ai_message` | `AIMessage` | 是 | 包含无效结构化输出的模型消息。 |

## 基类 {#extends}

- [`StructuredOutputError`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputError)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    tool_name: str,
    source: Exception,
    ai_message: AIMessage,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `tool_name` | `str` |
| `source` | `Exception` |
| `ai_message` | `AIMessage` |

## 属性 {#properties}

- <span id="member-tool_name-0"></span>[`tool_name`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError/tool_name)：未能解析其参数的工具名称。
- <span id="member-source-1"></span>[`source`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError/source)：导致结构化输出解析失败的原始异常。
- <span id="member-ai_message-2"></span>[`ai_message`](https://reference.langchain.com/python/langchain/agents/structured_output/StructuredOutputValidationError/ai_message)：包含无效结构化输出的模型消息。

## 相关文档 {#related-docs}

- [结构化输出](/docs/structured-output/)
