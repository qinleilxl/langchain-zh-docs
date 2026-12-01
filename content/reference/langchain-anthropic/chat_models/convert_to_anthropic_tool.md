---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/convert_to_anthropic_tool"
title: "convert_to_anthropic_tool"
kind: "function"
descriptionZh: "将工具对象转换为 Anthropic 工具定义。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.convert_to_anthropic_tool"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L3198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

将工具对象转换为 Anthropic 工具定义。


## 签名 {#signature}


~~~python
convert_to_anthropic_tool(
    tool: Mapping[str, Any] | type | Callable | BaseTool,
    *,
    strict: bool | None = None,
) -> AnthropicTool
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="tool"></span>`tool` | `Mapping[str, Any] \| type \| Callable \| BaseTool` | 是 | 要转换的对象，可以是 Anthropic 工具字典、Pydantic 模型、函数或 `BaseTool`。 |
| <span id="strict"></span>`strict` | `bool \| None` | 否 | 为 `True` 时，要求工具输入严格符合其架构。此选项需要 Claude Sonnet 4.5 或 Opus 4.1。默认值：`None`。 |

## 返回值 {#returns}


`AnthropicTool`

返回表示自定义工具的 `AnthropicTool`。
