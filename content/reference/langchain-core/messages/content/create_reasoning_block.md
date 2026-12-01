---
source: https://reference.langchain.com/python/langchain-core/messages/content/create_reasoning_block
title: create_reasoning_block
kind: function
descriptionZh: 创建一个 `ReasoningContentBlock`。
qualifiedName: langchain_core.messages.content.create_reasoning_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L1392
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个 `ReasoningContentBlock`。

## 签名 {#signature}

```python
def create_reasoning_block(
    reasoning: str | None=None,
    id: str | None=None,
    index: int | str | None=None,
    **kwargs: Any,
) -> ReasoningContentBlock: ...
```

## 说明 {#description}

**说明**

如果未提供 `id`，LangChain 会自动生成 UUID4，并加上 `'lc_'` 前缀，表明它是由 LangChain 生成的 ID。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="reasoning"></span>`reasoning` | `str \| None` | 否 | 推理文本或思考过程的摘要。 默认值：`None`。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 内容块的标识符。如果未提供，则自动生成。 默认值：`None`。 |
| <span id="index"></span>`index` | `int \| str \| None` | 否 | 内容块在汇总响应中的索引，用于流式传输。 默认值：`None`。 |

## 返回值 {#returns}

`ReasoningContentBlock`

格式正确的 `ReasoningContentBlock`。
