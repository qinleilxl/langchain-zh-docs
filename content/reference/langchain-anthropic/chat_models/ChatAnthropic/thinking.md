---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/thinking"
title: "thinking"
kind: "attribute"
descriptionZh: "配置 Claude 的思考行为。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.thinking"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1476"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

配置 Claude 的思考行为。

示例：

- `{"type": "enabled", "budget_tokens": 10_000}`（4.7 之前的模型）

- `{"type": "adaptive"}`（Opus 4.6 及之后的 4.x 版本、Opus 5、Opus 5.5、Sonnet 5）

- `{"type": "adaptive", "display": "summarized"}`（Opus 4.7 及之后的 4.x 版本、Opus 5、Opus 5.5、Sonnet 5）

- `{"type": "disabled"}`（Opus 5 和 Sonnet 5，这两个模型默认开启自适应思考）


### **Claude Opus 4.7 及之后的 4.x 版本、Opus 5、Opus 5.5 和 Sonnet 5**

这些模型已移除 `budget_tokens`。请使用 `{"type": "adaptive"}` 并通过 `output_config.effort` 控制推理强度。`display` 默认为 `"omitted"`，设为 `"summarized"` 可在响应中接收推理摘要。Opus 5 仅在推理强度为 `"high"` 或更低时支持禁用思考。Opus 5.5 无法禁用思考，请省略 `thinking` 并设置 `output_config.effort`。


## 签名 {#signature}


~~~python
thinking: dict[str, Any] | None = Field(default=None)
~~~
