---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/output_config"
title: "output_config"
kind: "attribute"
descriptionZh: "模型输出的配置选项。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.output_config"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1498"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

模型输出的配置选项。

支持以下键：

- `effort`：控制 Claude 响应使用的词元数量。可取 `"max"`、`"xhigh"`、`"high"`、`"medium"` 或 `"low"`。

- `format`：结构化输出的格式配置，通常通过 `with_structured_output` 设置。

- `task_budget`：智能体循环的建议词元预算（测试版），例如 `{"type": "tokens", "total": 128_000}`。

示例：


~~~python
ChatAnthropic(
    model="claude-opus-4-7",
    output_config={
        "effort": "xhigh",
        "task_budget": {"type": "tokens", "total": 128_000},
    },
)
~~~

详见 Anthropic 的[扩展输出](https://platform.claude.com/docs/en/api/go/beta/messages/create)文档。


## 签名 {#signature}


~~~python
output_config: dict[str, Any] | None = None
~~~
