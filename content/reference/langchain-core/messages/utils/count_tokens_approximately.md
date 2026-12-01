---
source: https://reference.langchain.com/python/langchain-core/messages/utils/count_tokens_approximately
title: count_tokens_approximately
kind: function
descriptionZh: 估算多条消息的 token 总数。
qualifiedName: langchain_core.messages.utils.count_tokens_approximately
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L2262
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

估算多条消息的 token 总数。

计数包含转换为字符串后的消息内容、角色，以及可选的名称。

- 对于 AI 消息，也会计入转换为字符串后的工具调用。
- 对于工具消息，也会计入工具调用 ID。
- 对于包含图像的多模态消息，每张图像按固定 token 数计费，不按 Base64 编码后的字符计算。
- 如果提供了工具，也会计入转换为字符串后的工具结构。

## 签名 {#signature}

```python
def count_tokens_approximately(
    messages: Iterable[MessageLikeRepresentation],
    *,
    chars_per_token: float=4.0,
    extra_tokens_per_message: float=3.0,
    count_name: bool=True,
    tokens_per_image: int=85,
    use_usage_metadata_scaling: bool=False,
    tools: list[BaseTool | dict[str, Any]] | None=None,
) -> int: ...
```

## 说明 {#description}

**说明：**

这是一种简单估算，结果可能与特定模型实际使用的 token 数不一致。精确计数请使用该模型专用的分词器。

多模态消息中的图像按每张固定数量的 token 估计，不按 Base64 编码后的字符计数，这样更接近实际用量。

**自 `langchain-core` 0.3.46 起提供**

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Iterable[MessageLikeRepresentation]` | 是 | 要计算 token 数量的消息列表。 |
| <span id="chars_per_token"></span>`chars_per_token` | `float` | 否 | 估算时每个 token 对应的字符数。对于常见英文文本，1 个 token 约相当于 4 个字符。也可以指定 `float` 值，以便更细致地控制估算。[查看更多](https://platform.openai.com/tokenizer)。 默认值：`4.0`。 |
| <span id="extra_tokens_per_message"></span>`extra_tokens_per_message` | `float` | 否 | 每条消息额外计入的 token 数，例如标记消息起始或结束的特殊 token。可以指定 `float` 值，以便更细致地控制估算。参见 [tiktoken 计数示例](https://github.com/openai/openai-cookbook/blob/main/examples/How_to_count_tokens_with_tiktoken.ipynb)。 默认值：`3.0`。 |
| <span id="count_name"></span>`count_name` | `bool` | 否 | 是否将消息的名称计入。 默认值：`True`。 |
| <span id="tokens_per_image"></span>`tokens_per_image` | `int` | 否 | 每张图像固定计入的 token 数，默认为 85，与 OpenAI 低分辨率图像的 token 用量一致。 默认值：`85`。 |
| <span id="use_usage_metadata_scaling"></span>`use_usage_metadata_scaling` | `bool` | 否 | 为 `True` 且所有 AI 消息的 `response_metadata['model_provider']` 都一致时，使用**最近一条**包含 `usage_metadata['total_tokens']` 的 AI 消息校准估算。缩放比例为 `AI_total_tokens / approx_tokens_up_to_that_AI_message`。 默认值：`False`。 |
| <span id="tools"></span>`tools` | `list[BaseTool \| dict[str, Any]] \| None` | 否 | 要计入 token 数量的工具列表。每个工具可以是 `BaseTool` 实例、表示工具结构的字典，或普通的可调用对象。`BaseTool` 实例和可调用对象会先转换为 OpenAI 工具格式，再进行计数。 默认值：`None`。 |

## 返回值 {#returns}

`int`

消息以及所提供工具（若有）的估算 token 数。
