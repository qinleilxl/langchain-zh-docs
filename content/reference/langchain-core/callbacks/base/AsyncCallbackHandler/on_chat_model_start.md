---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_chat_model_start"
title: "on_chat_model_start"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_chat_model_start"
descriptionZh: "聊天模型开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L580"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

聊天模型开始运行时调用。

**警告**

此方法用于聊天模型。如果要为非聊天模型实现处理器，请改用 `on_llm_start`。

**说明**

重写此方法时，签名**必须**包含 `serialized` 和 `messages` 两个必填的位置参数。请勿用 `*args` 代替：当回调系统在回退路径中把 `messages` 转成传给 `on_llm_start` 的提示文本时，这会引发 `IndexError`。请像下面这样显式声明签名：

```python
async def on_chat_model_start(
    self,
    serialized: dict[str, Any],
    messages: list[list[BaseMessage]],
    **kwargs: Any,
) -> None:
    raise NotImplementedError  # triggers fallback to on_llm_start
```

## 签名 {#signature}

```python
async def on_chat_model_start(
    self,
    serialized: dict[str, Any],
    messages: list[list[BaseMessage]],
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    **kwargs: Any,
) -> Any:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any]` | 是 | 聊天模型的序列化表示。 |
| <span id="messages"></span>`messages` | `list[list[BaseMessage]]` | 是 | 消息必须以嵌套列表传入。此位置参数是必填项，重写方法时也必须保留。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 元数据。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
