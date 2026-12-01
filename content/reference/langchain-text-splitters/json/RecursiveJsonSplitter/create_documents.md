---
source: "https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/create_documents"
title: "create_documents"
kind: "method"
descriptionZh: "将一组 JSON 对象（dict）转换为一组 Document 对象。"
status: "translated"
qualifiedName: "langchain_text_splitters.json.RecursiveJsonSplitter.create_documents"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L176"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将一组 JSON 对象（`dict`）转换为一组 `Document` 对象。

## 签名 {#signature}

~~~python
def create_documents(
    self,
    texts: list[dict[str, Any]],
    convert_lists: bool=False,
    ensure_ascii: bool=True,
    metadatas: list[dict[Any, Any]] | None=None,
) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="texts"></span>`texts` | `list[dict[str, Any]]` | 是 | 待切分并转换为文档的 JSON 数据列表。 |
| <span id="convert_lists"></span>`convert_lists` | `bool` | 否 | 是否先将列表转换成字典再切分。默认：`False`。 |
| <span id="ensure_ascii"></span>`ensure_ascii` | `bool` | 否 | 是否将 JSON 字符串中的非 ASCII 字符转义。默认：`True`。 |
| <span id="metadatas"></span>`metadatas` | `list[dict[Any, Any]] \| None` | 否 | 可选的元数据列表，按顺序与各输入文本对应。默认：`None`。 |

## 返回值 {#returns}

`list[Document]`

`Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L176)
