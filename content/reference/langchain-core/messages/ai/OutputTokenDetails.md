---
source: https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails
title: OutputTokenDetails
kind: class
descriptionZh: 输出 token 数量的明细。
qualifiedName: langchain_core.messages.ai.OutputTokenDetails
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L74
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

输出 token 数量的明细。

各项之和不必等于输出 token 总数，也不要求提供所有键。

## 签名 {#signature}

```python
class OutputTokenDetails(TypedDict, total=False):
    audio: int
    reasoning: int
```

## 说明 {#description}

**示例：**

```python
{
    "audio": 10,
    "reasoning": 200,
}
```

也可包含提供商特有的其他键。

**自 `langchain-core` 0.3.9 起提供**

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    audio: int,
    reasoning: int,
)
```

| 名称 | 类型 |
| --- | --- |
| `audio` | `int` |
| `reasoning` | `int` |

## 属性 {#properties}

- <span id="member-audio-0"></span>[`audio: int`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails/audio)
- <span id="member-reasoning-1"></span>[`reasoning: int`](https://reference.langchain.com/python/langchain-core/messages/ai/OutputTokenDetails/reasoning)
