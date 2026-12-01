---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/utils/mustache/Scopes"
title: "Scopes"
qualifiedName: "langchain_core.utils.mustache.Scopes"
descriptionZh: "表示渲染器在查找模板变量时使用的作用域列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/mustache.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示渲染器在查找模板变量时使用的作用域列表。

列表元素可以是用于查找值的映射，也可以是 `False` 或 `0`。渲染器在处理区块时会更新当前作用域。

## 签名 {#signature}

~~~python
Scopes: TypeAlias = list[Literal[False, 0] | Mapping[str, Any]]
~~~
