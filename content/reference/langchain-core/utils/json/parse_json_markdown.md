---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/json/parse_json_markdown"
title: "parse_json_markdown"
qualifiedName: "langchain_core.utils.json.parse_json_markdown"
descriptionZh: "从 Markdown 文本中提取并解析 JSON。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/json.py#L156"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 Markdown 文本中提取并解析 JSON。

先尝试解析整段输入；只有解析器抛出 `json.JSONDecodeError` 时，才尝试从三反引号围栏中取出内容重新解析。围栏可带 `json` 标记。

## 签名 {#signature}

~~~python
parse_json_markdown(
    json_string: str, *, parser: Callable[[str], Any] = parse_partial_json
) -> Any
~~~

## 参数 {#parameters}

- <span id="json_string"></span>`json_string`（`str`）：包含 JSON 的 Markdown 文本。
- <span id="parser"></span>`parser`（`Callable[[str], Any]`）：接收字符串并返回解析结果的函数。默认为 [`parse_partial_json`](https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json)。

## 返回值 {#returns}

`Any`：解析器返回的 Python 值。JSON 对象通常返回字典；使用默认解析器时，也可以返回列表、标量或 `None`。
