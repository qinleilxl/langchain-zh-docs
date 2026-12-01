---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/utils/formatting/StrictFormatter/vformat"
title: "vformat"
qualifiedName: "langchain_core.utils.formatting.StrictFormatter.vformat"
descriptionZh: "使用关键字参数格式化字符串；不接受位置替换参数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/formatting.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用关键字参数格式化字符串；不接受位置替换参数。

覆盖基类的 `vformat()`；仅在位置参数序列为空时调用标准库格式化器。

## 签名 {#signature}

~~~python
vformat(
    self, format_string: str, args: Sequence[Any], kwargs: Mapping[str, Any]
) -> str
~~~

## 参数 {#parameters}

- <span id="format_string"></span>`format_string`（`str`）：含替换字段的格式字符串，例如 `"{name}"`。
- <span id="args"></span>`args`（`Sequence[Any]`）：位置参数序列，必须为空。
- <span id="kwargs"></span>`kwargs`（`Mapping[str, Any]`）：填入命名占位符的关键字参数。

## 返回值 {#returns}

`str`：替换完成后的字符串。

## 异常 {#raises}

位置参数序列非空时抛出 `ValueError`。
