---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/strings/stringify_value"
title: "stringify_value"
qualifiedName: "langchain_core.utils.strings.stringify_value"
descriptionZh: "将值转换成可读文本，并递归处理字典和列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/strings.py#L7"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将值转换成可读文本，并递归处理字典和列表。

字符串原样返回。字典通过 [`stringify_dict`](https://reference.langchain.com/python/langchain-core/utils/strings/stringify_dict) 转换并加前导换行；列表的各元素先递归转换，再用换行连接。其他类型交给 `str()`。

## 签名 {#signature}

~~~python
stringify_value(val: Any) -> str
~~~

## 参数 {#parameters}

- <span id="val"></span>`val`（`Any`）：待转换的值，可为任意 Python 对象。

## 返回值 {#returns}

`str`：适合展示的文本，不保证是 JSON。
