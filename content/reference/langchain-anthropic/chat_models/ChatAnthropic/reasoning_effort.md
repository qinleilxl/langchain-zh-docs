---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/reasoning_effort"
title: "reasoning_effort"
kind: "attribute"
descriptionZh: "推理强度。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.reasoning_effort"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1526"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

推理强度。

用于配置 `output_config.effort`。如果没有显式设置 `thinking`，会将其默认设为 `{"type": "adaptive", "display": "summarized"}`。也可以在调用时传入，例如 `model.invoke(..., reasoning_effort="high")`。


### **`effort` 别名**

创建实例或调用模型时，也可用 `effort` 指定该字段。两者同时传入时，按 Pydantic 的别名解析顺序，以 `effort` 为准。


### 说明

对大多数模型，设为 `'high'` 与省略此参数的效果完全一致。Opus 5.5 默认使用 `'medium'`。

示例：`reasoning_effort="medium"`。


## 签名 {#signature}


~~~python
reasoning_effort: Literal['max', 'xhigh', 'high', 'medium', 'low'] | None = Field(default=None, alias='effort')
~~~
