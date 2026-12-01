---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/create_documents"
title: "create_documents"
kind: "method"
descriptionZh: "将一组文本转换为一组 Document 对象。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter.create_documents"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L428"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将一组文本转换为一组 `Document` 对象。

## 签名 {#signature}

~~~python
def create_documents(
    self,
    texts: list[str],
    metadatas: list[dict[Any, Any]] | None=None,
) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="texts"></span>`texts` | `list[str]` | 是 | 要切分并转换为文档的文本列表。 |
| <span id="metadatas"></span>`metadatas` | `list[dict[Any, Any]] \| None` | 否 | 可选的元数据列表，按顺序与各输入文本对应。默认：`None`。 |

## 返回值 {#returns}

`list[Document]`

`Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L428)
