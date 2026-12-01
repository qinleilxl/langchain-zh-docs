---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents"
title: "transform_documents"
kind: "method"
descriptionZh: "将一组文档转换为切分后的文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TextSplitter.transform_documents"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L310"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将一组文档转换为切分后的文档。

## 签名 {#signature}

~~~python
def transform_documents(
    self,
    documents: Sequence[Document],
    **kwargs: Any,
) -> Sequence[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="documents"></span>`documents` | `Sequence[Document]` | 是 | 待切分的文档序列。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 返回值 {#returns}

`Sequence[Document]`

切分后的文档列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L310)
