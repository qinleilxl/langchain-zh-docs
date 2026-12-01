---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/parse_tag"
title: "parse_tag"
qualifiedName: "langchain_core.utils.mustache.parse_tag"
descriptionZh: "从模板中解析一个 Mustache 标签及其类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L118"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从模板中解析一个 Mustache 标签及其类型。

在右分隔符处切开模板，根据标签开头的标记字符识别类型，并去除标签键两侧的空白。

## 签名 {#signature}

~~~python
parse_tag(template: str, l_del: str, r_del: str) -> tuple[tuple[str, str], str]
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str`）：以标签内容开始的剩余模板；左分隔符已由上一步移除。
- <span id="l_del"></span>`l_del`（`str`）：当前左分隔符。
- <span id="r_del"></span>`r_del`（`str`）：当前右分隔符。

## 返回值 {#returns}

`tuple[tuple[str, str], str]`：由标签类型、标签键组成的二元组，以及剩余模板。

## 异常 {#raises}

标签未闭合、标签内容为空，或更换分隔符的标签缺少结尾等号时，抛出 `ChevronError`。
