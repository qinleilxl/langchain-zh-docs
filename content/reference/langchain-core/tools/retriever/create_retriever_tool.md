---
source: https://reference.langchain.com/python/langchain-core/tools/retriever/create_retriever_tool
title: create_retriever_tool
kind: function
descriptionZh: 将文档检索器封装为可供智能体调用的结构化工具。
qualifiedName: langchain_core.tools.retriever.create_retriever_tool
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/retriever.py#L31
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建用于检索文档的工具。

## 签名 {#signature}

```python
def create_retriever_tool(
    retriever: BaseRetriever,
    name: str,
    description: str,
    *,
    document_prompt: BasePromptTemplate[str] | None = None,
    document_separator: str = "\n\n",
    response_format: Literal["content", "content_and_artifact"] = "content",
) -> StructuredTool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="retriever"></span>`retriever` | `BaseRetriever` | 是 | 查找文档时使用的检索器。 |
| <span id="name"></span>`name` | `str` | 是 | 工具名称。会传给语言模型，应唯一且能反映工具的用途。 |
| <span id="description"></span>`description` | `str` | 是 | 工具描述。会传给语言模型，应清楚说明工具的用途。 |
| <span id="document_prompt"></span>`document_prompt` | `BasePromptTemplate[str] \| None` | 否 | 用于格式化每篇文档的提示模板。默认值：`None`。 |
| <span id="document_separator"></span>`document_separator` | `str` | 否 | 文档之间使用的分隔符。默认值：`'\n\n'`。 |
| <span id="response_format"></span>`response_format` | `Literal['content', 'content_and_artifact']` | 否 | 工具的响应格式。设为 `'content'` 时，工具输出作为 `ToolMessage` 的正文；设为 `'content_and_artifact'` 时，工具输出对应 `(content, artifact)` 的二元组，其中 `artifact` 是检索到的文档列表。默认值：`'content'`。 |

## 返回值 {#returns}

`StructuredTool`

可交给智能体使用的工具。

未指定 `document_prompt` 时，使用每篇文档的 `page_content`。返回的工具同时支持同步与异步检索。

## 相关指南 {#related-docs}

- [BoxRetriever 集成](https://docs.langchain.com/oss/python/integrations/retrievers/box)
- [EgnyteRetriever 集成](https://docs.langchain.com/oss/python/integrations/retrievers/egnyte)
