---
source: https://reference.langchain.com/python/langchain-core/language_models/model_profile/ModelProfile
title: ModelProfile
kind: class
descriptionZh: 描述聊天模型能力的可选字段集合。
qualifiedName: langchain_core.language_models.model_profile.ModelProfile
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/model_profile.py#L13
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

通过 `model.profile` 暴露聊天模型能力。参阅[模型能力概览指南](https://docs.langchain.com/oss/python/langchain/models#model-profiles)了解用法。数据来自 [models.dev](https://github.com/sst/models.dev)，补充了额外字段，由 [`langchain-model-profiles`](https://github.com/langchain-ai/langchain/tree/master/libs/model-profiles) 包的 `langchain-profiles` 命令生成。

**测试版：** 字段和格式可能变化。此类型是 `total=False` 的 `TypedDict`，任何字段都可能缺失；可用 `.get()` 安全访问。

## 签名 {#signature}

```python
ModelProfile()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造器 {#constructors}

```python
__init__(
    name: str,
    status: str,
    release_date: str,
    last_updated: str,
    open_weights: bool,
    max_input_tokens: int,
    text_inputs: bool,
    image_inputs: bool,
    image_url_inputs: bool,
    pdf_inputs: bool,
    audio_inputs: bool,
    video_inputs: bool,
    image_tool_message: bool,
    pdf_tool_message: bool,
    max_output_tokens: int,
    reasoning_output: bool,
    reasoning_effort_levels: list[str],
    reasoning_effort_default: str,
    text_outputs: bool,
    image_outputs: bool,
    audio_outputs: bool,
    video_outputs: bool,
    tool_calling: bool,
    tool_choice: bool,
    tool_call_streaming: bool,
    mid_conversation_system_messages: bool,
    mid_conversation_tools: bool,
    structured_output: bool,
    attachment: bool,
    temperature: bool,
)
```

| 名称 | 类型 |
| --- | --- |
| `name` | `str` |
| `status` | `str` |
| `release_date` | `str` |
| `last_updated` | `str` |
| `open_weights` | `bool` |
| `max_input_tokens` | `int` |
| `text_inputs` | `bool` |
| `image_inputs` | `bool` |
| `image_url_inputs` | `bool` |
| `pdf_inputs` | `bool` |
| `audio_inputs` | `bool` |
| `video_inputs` | `bool` |
| `image_tool_message` | `bool` |
| `pdf_tool_message` | `bool` |
| `max_output_tokens` | `int` |
| `reasoning_output` | `bool` |
| `reasoning_effort_levels` | `list[str]` |
| `reasoning_effort_default` | `str` |
| `text_outputs` | `bool` |
| `image_outputs` | `bool` |
| `audio_outputs` | `bool` |
| `video_outputs` | `bool` |
| `tool_calling` | `bool` |
| `tool_choice` | `bool` |
| `tool_call_streaming` | `bool` |
| `mid_conversation_system_messages` | `bool` |
| `mid_conversation_tools` | `bool` |
| `structured_output` | `bool` |
| `attachment` | `bool` |
| `temperature` | `bool` |

## 属性 {#properties}

- `name`
- `status`
- `release_date`
- `last_updated`
- `open_weights`
- `max_input_tokens`
- `text_inputs`
- `image_inputs`
- `image_url_inputs`
- `pdf_inputs`
- `audio_inputs`
- `video_inputs`
- `image_tool_message`
- `pdf_tool_message`
- `max_output_tokens`
- `reasoning_output`
- `reasoning_effort_levels`
- `reasoning_effort_default`
- `text_outputs`
- `image_outputs`
- `audio_outputs`
- `video_outputs`
- `tool_calling`
- `tool_choice`
- `tool_call_streaming`
- `mid_conversation_system_messages`
- `mid_conversation_tools`
- `structured_output`
- `attachment`
- `temperature`
