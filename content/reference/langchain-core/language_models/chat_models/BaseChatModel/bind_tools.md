---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools
title: bind_tools
kind: method
descriptionZh: 将可供聊天模型调用的工具绑定到模型。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.bind_tools
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L2409
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

绑定后，模型可以在返回的消息中请求调用工具。

## 签名 {#signature}

```python
bind_tools(
    self,
    tools: Sequence[builtins.dict[str, Any] | type | Callable[..., Any] | BaseTool],
    *,
    tool_choice: str | None = None,
    **kwargs: Any,
) -> Runnable[LanguageModelInput, AIMessage]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `tools` | `Sequence[builtins.dict[str, Any] \| type \| Callable[..., Any] \| BaseTool]` | 是 | 要绑定到模型的工具序列。 |
| `tool_choice` | `str \| None` | 否 | 指定要调用的工具。设为 `'any'` 时，可使用任意一个工具；具体支持情况取决于模型集成。 默认： `None`。 |

## 返回值 {#returns}

`Runnable[LanguageModelInput, AIMessage]`

返回一个可调用模型的 `Runnable`，其结果为 `AIMessage`。
