---
source: "https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter"
title: "RecursiveJsonSplitter"
kind: "class"
descriptionZh: "将 JSON 数据切成较小的结构化片段，并保留层级关系。"
status: "translated"
qualifiedName: "langchain_text_splitters.json.RecursiveJsonSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L12"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将 JSON 数据切成较小的结构化片段，并保留层级关系。

该类可以按设置的大小上限和下限将 JSON 数据切成较小的字典或 JSON 格式的字符串。它支持嵌套结构，可在切分时把列表转换为字典，也可以将结果封装成文档对象。

## 签名 {#signature}

~~~python
class RecursiveJsonSplitter: ...
~~~

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, max_chunk_size: int=2000, min_chunk_size: int | None=None) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="max_chunk_size"></span>`max_chunk_size` | `int` | 否 | 单个片段的大小上限。默认：`2000`。 |
| <span id="min_chunk_size"></span>`min_chunk_size` | `int \| None` | 否 | 单个片段的大小下限。为 `None` 时，取片段大小上限减去 200 与 50 两者中的较大值。默认：`None`。 |

## 字段 {#properties}

- <span id="member-max_chunk_size-0"></span>[`max_chunk_size`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/max_chunk_size)：单个片段的大小上限。
- <span id="member-min_chunk_size-1"></span>[`min_chunk_size`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/min_chunk_size)：单个片段的大小下限；如果未显式指定，则根据 `max_chunk_size` 计算。

## 方法 {#methods}

- <span id="member-split_json-0"></span>[`split_json()`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/split_json)：将 JSON 数据切分成多个 JSON 片段。
- <span id="member-split_text-1"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/split_text)：将 JSON 数据切分并返回 JSON 格式的字符串列表。
- <span id="member-create_documents-2"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/create_documents)：将一组 JSON 对象（`dict`）转换为一组 `Document` 对象。

## 相关指南 {#related-docs}

- [切分 JSON 数据](https://docs.langchain.com/oss/python/integrations/splitters/recursive_json_splitter)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L12)
