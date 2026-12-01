---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/formatting/StrictFormatter"
title: "StrictFormatter"
qualifiedName: "langchain_core.utils.formatting.StrictFormatter"
descriptionZh: "用关键字参数替换占位符的字符串格式化器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/formatting.py#L8"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用关键字参数替换占位符的字符串格式化器。

此类继承 Python 标准库的 `string.Formatter`。提示模板只能通过命名参数进行替换，避免按位置传参导致的错误。

## 签名 {#signature}

~~~python
StrictFormatter()
~~~

## 继承关系 {#extends}

`string.Formatter`

## 方法 {#methods}

- <span id="member-vformat-0"></span>[`vformat`](https://reference.langchain.com/python/langchain-core/utils/formatting/StrictFormatter/vformat)：使用关键字参数格式化字符串；不接受位置替换参数。
- <span id="member-validate_input_variables-1"></span>[`validate_input_variables`](https://reference.langchain.com/python/langchain-core/utils/formatting/StrictFormatter/validate_input_variables)：检查给定的变量名能否为格式字符串中的占位符提供值。

## 示例 {#examples}

### 使用命名变量格式化提示模板 {#example-1}

~~~pycon
>>> fmt = StrictFormatter()
>>> fmt.format("Hello, {name}!", name="World")
'Hello, World!'
>>> fmt.format("Hello, {}!", "World")  # Raises ValueError
~~~
