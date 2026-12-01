---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/ensure_id"
title: "ensure_id"
qualifiedName: "langchain_core.utils.utils.ensure_id"
descriptionZh: "如果标识符缺失或为空字符串，则生成新的 LangChain 标识符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L509"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

如果标识符缺失或为空字符串，则生成新的 LangChain 标识符。

自动生成的标识符采用 `lc_` 前缀加 UUID4。传入非空字符串时直接使用，不检查它是否符合 UUID 格式。

## 签名 {#signature}

~~~python
ensure_id(id_val: str | None) -> str
~~~

## 参数 {#parameters}

- <span id="id_val"></span>`id_val`（`str | None`）：已有的标识符；可传 `None` 或空字符串要求自动生成。

## 返回值 {#returns}

`str`：原有标识符或刚生成的标识符。
