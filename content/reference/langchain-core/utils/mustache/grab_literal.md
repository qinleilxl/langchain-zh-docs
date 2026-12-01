---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/grab_literal"
title: "grab_literal"
qualifiedName: "langchain_core.utils.mustache.grab_literal"
descriptionZh: "从模板中取出直到下一个标签之前的字面文本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L41"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从模板中取出直到下一个标签之前的字面文本。

从该左分隔符的第一次出现处切开字符串。若没有找到分隔符，整个剩余模板都视为字面量。

## 签名 {#signature}

~~~python
grab_literal(template: str, l_del: str) -> tuple[str, str]
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str`）：待解析的模板文本。
- <span id="l_del"></span>`l_del`（`str`）：标签的左分隔符。

## 返回值 {#returns}

`tuple[str, str]`：左分隔符之前的字面文本，以及移除该分隔符后的剩余模板。
