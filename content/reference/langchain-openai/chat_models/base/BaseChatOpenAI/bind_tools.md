---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/bind_tools"
title: "bind_tools"
kind: "method"
descriptionZh: "将工具或类似工具的对象绑定到此聊天模型。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.bind_tools"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L2511"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

将工具或类似工具的对象绑定到此聊天模型。

要求模型兼容 OpenAI 的工具调用接口。


## 签名 {#signature}


~~~python
bind_tools(
    self,
    tools: Sequence[dict[str, Any] | type | Callable | BaseTool],
    *,
    tool_choice: dict | str | bool | None = None,
    strict: bool | None = None,
    parallel_tool_calls: bool | None = None,
    response_format: _DictOrPydanticClass | None = None,
    kwargs: Any = {},
) -> Runnable[LanguageModelInput, AIMessage]
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="tools"></span>`tools` | `Sequence[dict[str, Any] \| type \| Callable \| BaseTool]` | 是 | 要绑定到此聊天模型的一组工具定义。支持 [`convert_to_openai_tool`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool) 可处理的任何工具定义。 |
| <span id="tool_choice"></span>`tool_choice` | `dict \| str \| bool \| None` | 否 | 指定模型需要调用哪个工具。传入 `'<<tool_name>>'` 或 `{"type": "function", "function": {"name": <<tool_name>>}}` 会调用该工具。传入 `'auto'` 由模型自行决定（可不调用），`'none'` 禁止调用；`'any'`、`'required'` 或 `True` 要求至少调用一个工具；`False` 或 `None` 保持 OpenAI 的默认行为。（默认值：`None`） |
| <span id="strict"></span>`strict` | `bool \| None` | 否 | 若为 `True`，保证模型输出与工具定义中的 JSON Schema 完全一致，同时根据[支持的架构](https://platform.openai.com/docs/guides/structured-outputs/supported-schemas?api-mode=responses#supported-schemas)验证输入架构。若为 `False`，不验证输入架构和模型输出。若为 `None`，不向模型传入 `strict`。（默认值：`None`） |
| <span id="parallel_tool_calls"></span>`parallel_tool_calls` | `bool \| None` | 否 | 设为 `False` 可禁止并行调用工具。默认值 `None` 表示不指定，允许并行调用。（默认值：`None`） |
| <span id="response_format"></span>`response_format` | `_DictOrPydanticClass \| None` | 否 | 用于规定模型响应格式的可选架构。如果提供此项且模型没有调用工具，模型会生成[结构化响应](https://platform.openai.com/docs/guides/structured-outputs)。（默认值：`None`） |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 任何额外参数都直接转发给 `bind`。（默认值：`{}`） |
