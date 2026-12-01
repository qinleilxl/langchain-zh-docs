---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events
title: stream_events
kind: method
descriptionZh: 流式传输此聊天模型的事件。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.stream_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L1350
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式传输此聊天模型的事件。

`version="v1"` 或 `"v2"` 时逐个产出 `StreamEvent` 字典（参见 `Runnable.stream_events`）；`version="v3"` 时返回 `ChatModelStream`，其中公开带类型的投影（`.text`、`.reasoning`、`.tool_calls`、`.output`）。

**测试版**

`version="v3"` 仍处于测试阶段。协议格式、返回类型和公开接口可能在后续版本中变化。调用时会在运行时发出 `LangChainBetaWarning`。

**v3 始终生成 v1 格式的内容**

无论模型的 `output_version` 属性如何设置，`ChatModelStream.output.content` 始终是 v1 内容块列表（如文本、推理、工具调用、图像等）。这个设置只影响旧有的 `stream()`、`astream()` 和 `invoke()` 路径。如果在同一流水线内混用 `stream_events(version="v3")` 与这些方法，并要求输出格式一致，请在模型上设置 `output_version="v1"`。

## 签名 {#signature}

```python
def stream_events(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None=None,
    *,
    version: Literal['v1', 'v2', 'v3']='v2',
    stop: list[str] | None=None,
    **kwargs: Any,
) -> Iterator[StreamEvent] | ChatModelStream: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="input"></span>`input` | `LanguageModelInput` | 是 | 模型输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 可选的 `Runnable` 配置。 默认值：`None`。 |
| <span id="version"></span>`version` | `Literal['v1', 'v2', 'v3']` | 否 | 流式事件的架构版本。`"v3"` 选择以内容块为中心的流式协议。 默认值：`'v2'`。 |
| <span id="stop"></span>`stop` | `list[str] \| None` | 否 | 可选的停止序列。仅在 `version="v3"` 时使用，否则忽略。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。在 `version="v3"` 时转交给模型。 |

## 返回值 {#returns}

`Iterator[StreamEvent] | ChatModelStream`

`version="v3"` 时返回带类型投影的 `ChatModelStream`，否则返回 `Iterator[StreamEvent]`。
