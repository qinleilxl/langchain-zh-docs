---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke
title: invoke
kind: method
descriptionZh: 对单个输入执行一次同步聊天模型调用。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.invoke
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L515
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对单个输入执行一次同步聊天模型调用，返回 `AIMessage`。输入可为提示值、字符串或可转为消息的序列。

## 签名 {#signature}

```python
invoke(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None = None,
    *,
    stop: list[str] | None = None,
    **kwargs: Any,
) -> AIMessage
```

## 参数 {#parameters}

| 参数 | 含义 |
| --- | --- |
| `input` | 提示值、字符串或消息序列。 |
| `config` | 可选的 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)，可用于追踪、回调和运行配置。 |
| `stop` | 可选的停止序列。 |
| `**kwargs` | 传给模型调用的其他关键字参数。 |

## 返回值 {#returns}

模型返回的 `AIMessage`。
