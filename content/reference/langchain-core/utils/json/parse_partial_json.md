---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/json/parse_partial_json"
title: "parse_partial_json"
qualifiedName: "langchain_core.utils.json.parse_partial_json"
descriptionZh: "解析可能缺少右花括号等结束符号的 JSON 文本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/json.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

解析可能缺少右花括号等结束符号的 JSON 文本。

先按原样解析输入。如果解析失败，会尝试闭合未结束的字符串、对象和数组，必要时丢弃无法解析的尾部内容。

## 签名 {#signature}

~~~python
parse_partial_json(s: str, *, strict: bool = False) -> Any
~~~

## 参数 {#parameters}

- <span id="s"></span>`s`（`str`）：要解析的 JSON 字符串。
- <span id="strict"></span>`strict`（`bool`）：传给 `json.loads` 的严格解析选项，控制字符串中的未转义控制字符。默认值为 `False`。开启此选项不等于禁用不完整 JSON 的修复。

## 返回值 {#returns}

`Any`：解析后的 Python 值。JSON 对象对应字典，数组对应列表；也可能返回标量。遇到不匹配的闭合括号时返回 `None`。

## 异常 {#raises}

如果最终无法解析，则抛出 `json.JSONDecodeError`。
