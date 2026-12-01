---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/json/parse_and_check_json_markdown"
title: "parse_and_check_json_markdown"
qualifiedName: "langchain_core.utils.json.parse_and_check_json_markdown"
descriptionZh: "解析 Markdown 中的 JSON 对象并检查其中是否包含预期的键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/json.py#L208"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析 Markdown 中的 JSON 对象并检查其中是否包含预期的键。

先解析 JSON，再要求顶层结果是字典，最后检查指定的键是否都存在。不会检查这些键对应的值是否符合某个模式。

## 签名 {#signature}

~~~python
parse_and_check_json_markdown(
    text: str, expected_keys: list[str]
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：包含 JSON 的 Markdown 文本。
- <span id="expected_keys"></span>`expected_keys`（`list[str]`）：解析所得对象中必须存在的键。

## 返回值 {#returns}

`dict[str, Any]`：包含所有预期键的 Python 字典。

## 异常 {#raises}

解析失败、顶层结果不是字典或缺少预期的键时，抛出 [`OutputParserException`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException)。
