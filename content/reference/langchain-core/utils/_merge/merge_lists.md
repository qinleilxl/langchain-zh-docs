---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/_merge/merge_lists"
title: "merge_lists"
qualifiedName: "langchain_core.utils._merge.merge_lists"
descriptionZh: "合并多个列表，并按索引合并可对应的字典项。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_merge.py#L98"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

合并多个列表，并按索引合并可对应的字典项。

跳过值为 `None` 的列表。带整数索引或 `lc_` 开头字符串索引的字典项，如果其 `index` 与已有项一致，且两者都非空的 `id` 不冲突，就合并到第一个匹配项。其他元素依次追加。

## 签名 {#signature}

~~~python
merge_lists(left: list[Any] | None, *others: list[Any] | None) -> list[Any] | None
~~~

## 参数 {#parameters}

- <span id="left"></span>`left`（`list[Any] | None`）：作为合并起点的第一个列表；可以为 `None`。
- <span id="others"></span>`others`（`list[Any] | None`）：其余要合入的列表，可以省略，也可以包含 `None`。

## 返回值 {#returns}

`list[Any] | None`：合并后的列表。如果所有输入都是 `None`，则返回 `None`。
