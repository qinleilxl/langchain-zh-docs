---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream
title: stream
kind: method
descriptionZh: 以迭代器的形式流式返回聊天模型的消息片段。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.stream
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L769
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对单个输入执行调用，逐步返回 `AIMessageChunk`。模型禁用流式输出或不支持该调用方式时，会回退到普通调用并返回一个片段。

## 签名 {#signature}

```python
stream(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None = None,
    *,
    stop: list[str] | None = None,
    **kwargs: Any,
) -> Iterator[AIMessageChunk]
```

## 参数 {#parameters}

| 参数 | 含义 |
| --- | --- |
| `input` | 提示值、字符串或消息序列。 |
| `config` | 可选的 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。 |
| `stop` | 可选的停止序列。 |
| `**kwargs` | 传给模型流式调用的其他关键字参数。 |

## 返回值 {#returns}

返回 `AIMessageChunk` 的迭代器。
