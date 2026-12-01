---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/strings/stringify_dict"
title: "stringify_dict"
qualifiedName: "langchain_core.utils.strings.stringify_dict"
descriptionZh: "将字典格式化为由换行符分隔的键值对文本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/strings.py#L25"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将字典格式化为由换行符分隔的键值对文本。

按字典的迭代顺序输出，每条记录写成「键: 值」，并带结尾换行。值由 [`stringify_value`](https://reference.langchain.com/python/langchain-core/utils/strings/stringify_value) 转换。

## 签名 {#signature}

~~~python
stringify_dict(data: dict[Any, Any]) -> str
~~~

## 参数 {#parameters}

- <span id="data"></span>`data`（`dict[Any, Any]`）：要格式化为文本的字典。

## 返回值 {#returns}

`str`：字典中各条记录的文本。
