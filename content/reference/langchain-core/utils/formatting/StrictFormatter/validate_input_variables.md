---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/utils/formatting/StrictFormatter/validate_input_variables"
title: "validate_input_variables"
qualifiedName: "langchain_core.utils.formatting.StrictFormatter.validate_input_variables"
descriptionZh: "检查给定的变量名能否为格式字符串中的占位符提供值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/formatting.py#L50"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检查给定的变量名能否为格式字符串中的占位符提供值。

使用占位字符串尝试格式化输入模板。可在实际填充值前发现缺失变量和部分格式错误。此实现不拒绝没有出现在模板里的多余变量名。

## 签名 {#signature}

~~~python
validate_input_variables(
    self, format_string: str, input_variables: list[str]
) -> None
~~~

## 参数 {#parameters}

- <span id="format_string"></span>`format_string`（`str`）：含替换字段的字符串，例如 `"Hello, {name}!"`。
- <span id="input_variables"></span>`input_variables`（`list[str]`）：可用于填充占位符的变量名列表。

## 返回值 {#returns}

`None`。校验成功只表示使用占位值可以完成格式化。

## 异常 {#raises}

模板引用了列表中不存在的名称时，抛出 `KeyError`。格式不合法时也可能传出标准库格式化器的异常。

## 示例 {#examples}

### 校验模板里的命名占位符 {#example-1}

~~~pycon
>>> fmt = StrictFormatter()
>>> fmt.validate_input_variables("Hello, {name}!", ["name"])  # OK
>>> fmt.validate_input_variables("Hello, {name}!", ["other"])  # Raises
~~~
