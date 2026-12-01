---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/parse"
title: "parse"
kind: "method"
descriptionZh: "按模式解析模型消息中的结构化输出。"
qualifiedName: "langchain.agents.structured_output.ProviderStrategyBinding.parse"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L406"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按模式解析模型消息中的结构化输出。

## 签名 {#signature}

```python
parse(
    self,
    response: AIMessage,
) -> SchemaT | dict[str, Any]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="response"></span>`response` | `AIMessage` | 是 | 包含结构化输出的模型消息。 |

## 返回值 {#returns}

`SchemaT | dict[str, Any]`。返回按模式类型解析后的响应。首先从 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 中提取文本，再将其解析为 JSON 并按模式构造响应。若模式本身是 JSON Schema 字典，LangChain 不再按该字典进行额外验证。

## 异常 {#raises}

提取文本、解析 JSON 或按模式验证失败时抛出 `ValueError`。
