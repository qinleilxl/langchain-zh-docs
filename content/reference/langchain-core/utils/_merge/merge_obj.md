---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/_merge/merge_obj"
title: "merge_obj"
qualifiedName: "langchain_core.utils._merge.merge_obj"
descriptionZh: "合并两个对象，支持字符串、字典、列表和相等的同类型值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_merge.py#L180"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

合并两个对象，支持字符串、字典、列表和相等的同类型值。

任一输入为 `None` 时返回另一个值。字符串直接拼接，字典和列表分别委托给 [`merge_dicts`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts) 和 [`merge_lists`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_lists)。其他同类型且相等的对象返回左值。

## 签名 {#signature}

~~~python
merge_obj(left: Any, right: Any) -> Any
~~~

## 参数 {#parameters}

- <span id="left"></span>`left`（`Any`）：左侧对象。
- <span id="right"></span>`right`（`Any`）：右侧对象。

## 返回值 {#returns}

`Any`：合并后的值。

## 异常 {#raises}

两个非空对象类型不同，或递归合并字典时发生类型冲突，会抛出 `TypeError`。其他无法合并的不等值会引发 `ValueError`。
