---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/azure/AzureChatOpenAI/disabled_params"
title: "disabled_params"
kind: "attribute"
descriptionZh: "指定给定模型不应使用的 OpenAI 客户端或 `chat.completions` 端点参数。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.azure.AzureChatOpenAI.disabled_params"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/azure.py#L579"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

指定给定模型不应使用的 OpenAI 客户端或 `chat.completions` 端点参数。

用 `{"param": None | ['val1', 'val2']}` 表示。键是参数名；值为 `None` 表示永远不默认使用该参数，也可以用列表指定要禁用的参数值。

例如，较旧的模型可能完全不支持 `'parallel_tool_calls'`。此时可传入 `disabled_params={"parallel_tool_calls": None}`。

禁用的参数不会由 `langchain_openai.chat_models.azure.AzureChatOpenAI.with_structured_output` 等方法默认传入，但调用时仍可显式传值。

默认情况下，除非指定 `model_name="gpt-4o"`，否则会禁用并行工具调用参数。原文此处写作 `'parallel_tools_calls'`，固定源码实际使用的是 `'parallel_tool_calls'`。


## 签名 {#signature}


~~~python
disabled_params: dict[str, Any] | None = Field(default=None)
~~~
