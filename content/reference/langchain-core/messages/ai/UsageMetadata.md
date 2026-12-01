---
source: https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata
title: UsageMetadata
kind: type
descriptionZh: 跨模型一致的消息用量元数据。
qualifiedName: langchain_core.messages.ai.UsageMetadata
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L104
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`UsageMetadata` 使用同一套字段表示不同模型的 token 用量。它与 LangSmith SDK 的同名类型不同，后者还有记录成本的额外字段。

## 签名 {#signature}

```python
class UsageMetadata(TypedDict):
    input_tokens: int
    output_tokens: int
    total_tokens: int
    input_token_details: NotRequired[InputTokenDetails]
    output_token_details: NotRequired[OutputTokenDetails]
```

## 示例 {#description}

```python
{
    "input_tokens": 350,
    "output_tokens": 240,
    "total_tokens": 590,
    "input_token_details": {
        "audio": 10,
        "cache_creation": 200,
        "cache_read": 100,
    },
    "output_token_details": {
        "audio": 10,
        "reasoning": 200,
    },
}
```

## 继承关系 {#extends}

- `TypedDict`

## 属性 {#properties}

### `input_tokens` {#member-input_tokens-0}

输入的 token 总数，包括各种输入类型。

### `output_tokens` {#member-output_tokens-1}

输出的 token 总数，包括各种输出类型。

### `total_tokens` {#member-total_tokens-2}

总 token 数，即 `input_tokens + output_tokens`。

### `input_token_details` {#member-input_token_details-3}

可选的输入 token 明细，见 [`InputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/InputTokenDetails)。例如：`audio` 为音频输入，`cache_creation` 为写入缓存，`cache_read` 为命中缓存的输入。

### `output_token_details` {#member-output_token_details-4}

可选的输出 token 明细，见 [`OutputTokenDetails`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails)。例如：`audio` 为音频输出，`reasoning` 为未作为模型输出返回的推理 token。

## 构造方式 {#constructors}

### `__init__` {#member-__init__-0}

这是 `TypedDict` 类型，运行时值为普通字典。`input_token_details` 和 `output_token_details` 自 `langchain-core` 0.3.9 加入。明细不必包含所有类别，加总也不必等于输入或输出的 token 总数。
