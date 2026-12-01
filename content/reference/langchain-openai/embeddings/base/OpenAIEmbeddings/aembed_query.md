---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_query"
title: "aembed_query"
kind: "method"
descriptionZh: "异步调用 OpenAI 嵌入端点，为查询文本生成嵌入向量。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.aembed_query"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L808"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

异步调用 OpenAI 嵌入端点，为查询文本生成嵌入向量。


## 签名 {#signature}


~~~python
aembed_query(
    self,
    text: str,
    kwargs: Any = {},
) -> list[float]
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待转换为嵌入向量的文本。 |
| <span id="kwargs"></span>`kwargs` | `Any` | 否 | 转发给嵌入 API 的额外关键字参数。（默认值：`{}`） |

## 返回值 {#returns}


`list[float]`

该文本对应的嵌入向量。
