---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/l_sa_check"
title: "l_sa_check"
qualifiedName: "langchain_core.utils.mustache.l_sa_check"
descriptionZh: "从标签左侧初步判断它能否独占一行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从标签左侧初步判断它能否独占一行。

如果左侧字面文本包含换行，或上一标签已独占一行，则检查最后一个换行后的内容。只有内容为空或全是空白时，才有可能独占一行。

## 签名 {#signature}

~~~python
l_sa_check(
    template: str,  # noqa: ARG001
    literal: str,
    is_standalone: bool,  # noqa: FBT001
) -> bool
~~~

## 参数 {#parameters}

- <span id="template"></span>`template`（`str`）：模板文本；接口保留此参数，当前实现不使用。
- <span id="literal"></span>`literal`（`str`）：标签左侧的字面文本。
- <span id="is_standalone"></span>`is_standalone`（`bool`）：此前是否已处于独占一行的状态。

## 返回值 {#returns}

`bool`：当前标签是否仍可能独占一行。
