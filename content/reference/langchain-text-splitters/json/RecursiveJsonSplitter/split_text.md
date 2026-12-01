---
source: "https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "将 JSON 数据切分并返回 JSON 格式的字符串列表。"
status: "translated"
qualifiedName: "langchain_text_splitters.json.RecursiveJsonSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将 JSON 数据切分并返回 JSON 格式的字符串列表。

## 签名 {#signature}

~~~python
def split_text(
    self,
    json_data: dict[str, Any],
    convert_lists: bool=False,
    ensure_ascii: bool=True,
) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="json_data"></span>`json_data` | `dict[str, Any]` | 是 | 待切分的 JSON 数据。 |
| <span id="convert_lists"></span>`convert_lists` | `bool` | 否 | 是否先将 JSON 中的列表转换成字典再切分。默认：`False`。 |
| <span id="ensure_ascii"></span>`ensure_ascii` | `bool` | 否 | 是否将 JSON 字符串中的非 ASCII 字符转义。默认：`True`。 |

## 返回值 {#returns}

`list[str]`

JSON 格式的字符串列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L154)
