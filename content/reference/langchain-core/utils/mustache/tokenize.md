---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/tokenize"
title: "tokenize"
qualifiedName: "langchain_core.utils.mustache.tokenize"
descriptionZh: "逐个生成 Mustache 模板中的文本和标签标记。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L199"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

逐个生成 Mustache 模板中的文本和标签标记。

按需从字符串中读取标记。虽然上游描述提到类文件对象，此版本的签名和实现都要求模板字符串；文件内容需先读成字符串。

## 签名 {#signature}

~~~python
tokenize(
    template: str, def_ldel: str = "{{", def_rdel: str = "}}"
) -> Iterator[tuple[str, str]]
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str`）：Mustache 模板字符串。
- <span id="def_ldel"></span>`def_ldel`（`str`）：起始左分隔符，默认为 `{{`。
- <span id="def_rdel"></span>`def_rdel`（`str`）：起始右分隔符，默认为 `}}`。

## 返回值 {#returns}

`Iterator[tuple[str, str]]`：每项包含标记类型和标签键；如果是字面文本，第二项为原文本。类型包括 `literal`、`variable`、`section`、`inverted section`、`end`、`partial` 等。

## 异常 {#raises}

遇到未闭合或不匹配的标签等模板语法错误时，抛出 `ChevronError`。
