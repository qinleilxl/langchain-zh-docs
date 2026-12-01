---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/set_text"
title: "set_text"
qualifiedName: "langchain_core.outputs.chat_generation.ChatGeneration.set_text"
descriptionZh: "将消息中的文本写入生成结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py#L44"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将消息中的文本写入生成结果。

这是 Pydantic 模型的后置校验器。通常使用消息的 `text`；如果内容列表中有旧格式的文本块（包含 `text`，且 `type` 缺失或为 `None`），则按顺序拼接纯字符串、标记为 `"text"` 的块和这些旧格式文本块。

## 签名 {#signature}

~~~python
@model_validator(mode='after')
def set_text(self) -> Self:
~~~

## 返回值 {#returns}

`Self`：完成更新的当前实例。
