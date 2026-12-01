---
source: https://reference.langchain.com/python/langchain-core/messages/ai/add_usage
title: add_usage
kind: function
descriptionZh: 递归地将两个 `UsageMetadata` 对象对应的值相加。
qualifiedName: langchain_core.messages.ai.add_usage
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L734
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

递归地将两个 `UsageMetadata` 对象对应的值相加。

## 签名 {#signature}

```python
def add_usage(left: UsageMetadata | None, right: UsageMetadata | None) -> UsageMetadata: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages.ai import add_usage

left = UsageMetadata(
    input_tokens=5,
    output_tokens=0,
    total_tokens=5,
    input_token_details=InputTokenDetails(cache_read=3),
)
right = UsageMetadata(
    input_tokens=0,
    output_tokens=10,
    total_tokens=10,
    output_token_details=OutputTokenDetails(reasoning=4),
)

add_usage(left, right)
```

结果如下：

```python
UsageMetadata(
    input_tokens=5,
    output_tokens=10,
    total_tokens=15,
    input_token_details=InputTokenDetails(cache_read=3),
    output_token_details=OutputTokenDetails(reasoning=4),
)
```

**参数：**

- `left`：第一个 `UsageMetadata` 对象。
- `right`：第二个 `UsageMetadata` 对象。

## 返回值 {#returns}

`UsageMetadata`

两个 `UsageMetadata` 对象相加后的用量数据。
