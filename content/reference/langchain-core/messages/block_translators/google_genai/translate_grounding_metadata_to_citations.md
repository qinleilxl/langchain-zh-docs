---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/google_genai/translate_grounding_metadata_to_citations
title: translate_grounding_metadata_to_citations
kind: function
descriptionZh: 将 Google AI 的参考来源元数据（grounding metadata）转换为 LangChain 引用。
qualifiedName: langchain_core.messages.block_translators.google_genai.translate_grounding_metadata_to_citations
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/google_genai.py#L25
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 Google AI 的参考来源元数据（grounding metadata）转换为 LangChain 引用。

## 签名 {#signature}

```python
def translate_grounding_metadata_to_citations(
    grounding_metadata: dict[str, Any],
) -> list[Citation]: ...
```

## 说明 {#description}

**示例：**

```pycon
>>> metadata = {
...     "web_search_queries": ["UEFA Euro 2024 winner"],
...     "grounding_chunks": [
...         {
...             "web": {
...                 "uri": "https://uefa.com/euro2024",
...                 "title": "UEFA Euro 2024 Results",
...             }
...         }
...     ],
...     "grounding_supports": [
...         {
...             "segment": {
...                 "start_index": 0,
...                 "end_index": 47,
...                 "text": "Spain won the UEFA Euro 2024 championship",
...             },
...             "grounding_chunk_indices": [0],
...         }
...     ],
... }
>>> citations = translate_grounding_metadata_to_citations(metadata)
>>> len(citations)
1
>>> citations[0]["url"]
'https://uefa.com/euro2024'
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="grounding_metadata"></span>`grounding_metadata` | `dict[str, Any]` | 是 | Google AI 的参考来源元数据，包含网页搜索查询、来源分块（grounding chunks）以及回答片段与来源的对应关系（grounding supports）。 |

## 返回值 {#returns}

`list[Citation]`

根据参考来源元数据转换得到的 `Citation` 内容块列表。
