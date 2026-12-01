---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/strings/comma_list"
title: "comma_list"
qualifiedName: "langchain_core.utils.strings.comma_list"
descriptionZh: "将可迭代对象中的元素转换成用逗号和空格连接的字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/strings.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将可迭代对象中的元素转换成用逗号和空格连接的字符串。

## 签名 {#signature}

~~~python
comma_list(items: Iterable[Any]) -> str
~~~

## 参数 {#parameters}

- <span id="items"></span>`items`（`Iterable[Any]`）：要转换的可迭代对象。元素通过 `str()` 转换。

## 返回值 {#returns}

`str`：用 `", "` 连接的字符串。
