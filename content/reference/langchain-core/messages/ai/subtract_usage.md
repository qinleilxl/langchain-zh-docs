---
source: https://reference.langchain.com/python/langchain-core/messages/ai/subtract_usage
title: subtract_usage
kind: function
descriptionZh: 递归地将两个 `UsageMetadata` 对象对应的值相减。
qualifiedName: langchain_core.messages.ai.subtract_usage
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L793
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

递归地将两个 `UsageMetadata` 对象对应的值相减。

token 数量不能为负数，因此实际计算的是 `max(left - right, 0)`。

## 签名 {#signature}

```python
def subtract_usage(left: UsageMetadata | None, right: UsageMetadata | None) -> UsageMetadata: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages.ai import subtract_usage

left = UsageMetadata(
    input_tokens=5,
    output_tokens=10,
    total_tokens=15,
    input_token_details=InputTokenDetails(cache_read=4),
)
right = UsageMetadata(
    input_tokens=3,
    output_tokens=8,
    total_tokens=11,
    output_token_details=OutputTokenDetails(reasoning=4),
)

subtract_usage(left, right)
```

结果如下：

```python
UsageMetadata(
    input_tokens=2,
    output_tokens=2,
    total_tokens=4,
    input_token_details=InputTokenDetails(cache_read=4),
    output_token_details=OutputTokenDetails(reasoning=0),
)
```

**参数：**

- `left`：第一个 `UsageMetadata` 对象。
- `right`：第二个 `UsageMetadata` 对象。

## 返回值 {#returns}

`UsageMetadata`

相减后得到的 `UsageMetadata`。
