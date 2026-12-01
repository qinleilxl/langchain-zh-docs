---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_documents"
title: "aembed_documents"
kind: "method"
descriptionZh: "异步调用 OpenAI 嵌入端点，为用于检索的文档生成嵌入向量。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.aembed_documents"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L760"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

异步调用 OpenAI 嵌入端点，为用于检索的文档生成嵌入向量。


## 签名 {#signature}


~~~python
aembed_documents(
    self,
    texts: list[str],
    chunk_size: int | None = None,
    kwargs: Any = {},
) -> list[list[float]]
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="texts"></span>`texts` | `list[str]` | 是 | 待转换为嵌入向量的文本列表。 |
| <span id="chunk_size"></span>`chunk_size` | `int \| None` | 否 | 批次大小。为 `None` 时使用类中配置的批次大小。（默认值：`None`） |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 转发给嵌入 API 的额外关键字参数。（默认值：`{}`） |

## 返回值 {#returns}


`list[list[float]]`

嵌入向量列表，每条文本对应一个向量。
