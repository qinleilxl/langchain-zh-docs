---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager/on_chat_model_start"
title: "on_chat_model_start"
qualifiedName: "langchain_core.callbacks.manager.CallbackManager.on_chat_model_start"
descriptionZh: "聊天模型开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1418"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型开始运行时调用。

## 签名 {#signature}

```python
def on_chat_model_start(
    self,
    serialized: dict[str, Any],
    messages: list[list[BaseMessage]],
    run_id: UUID | None = None,
    **kwargs: Any,
) -> list[CallbackManagerForLLMRun]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any]` | 是 | LLM 的序列化表示。 |
| <span id="messages"></span>`messages` | `list[list[BaseMessage]]` | 是 | 消息列表。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`list[CallbackManagerForLLMRun]`

每组消息对应一次 LLM 运行，并分配一个回调管理器。
