---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/ainvoke"
title: "ainvoke"
qualifiedName: "langchain_core.retrievers.BaseRetriever.ainvoke"
descriptionZh: "异步调用检索器，获取相关文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py#L236"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步调用检索器，获取相关文档。

这是异步调用检索器的主要入口。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: str,
    config: RunnableConfig | None = None,
    **kwargs: Any,
) -> list[Document]:
    ...
```

## 说明 {#description}

**示例**

```python
await retriever.ainvoke("query")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `str` | 是 | 查询字符串。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 检索器的运行配置。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要传给检索器的附加参数。 |

## 返回值 {#returns}

`list[Document]`

相关文档列表。
