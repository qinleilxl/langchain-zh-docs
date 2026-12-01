---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts"
title: "merge_dicts"
qualifiedName: "langchain_core.utils._merge.merge_dicts"
descriptionZh: "依次合并多个字典，并按值的类型处理同名键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/_merge.py#L6"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

依次合并多个字典，并按值的类型处理同名键。

依次遍历右侧字典。若左侧同名键的值为 `None` 而右侧有值，则采用右侧的值；反过来，右侧的 `None` 不覆盖已有的值。字典和列表会递归合并，字符串通常拼接，普通整数通常相加。相同的 `id`、`output_version` 和 `model_provider` 字符串保留一次；`lc_` 开头的字符串索引保留左值，重复的整数索引和时间字段采用右值。

## 签名 {#signature}

~~~python
merge_dicts(left: dict[str, Any], *others: dict[str, Any]) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="left"></span>`left`（`dict[str, Any]`）：作为合并起点的第一个字典。
- <span id="others"></span>`others`（`dict[str, Any]`）：其余要按顺序合入的字典，可以不提供。

## 返回值 {#returns}

`dict[str, Any]`：合并后的新字典。

## 异常 {#raises}

同一键的两个非空值类型不一致，或类型相同但无法合并时，抛出 `TypeError`。不同的布尔值不会相加。

## 示例 {#examples}

### 用右侧的值替代 None {#example-1}

对于 `function_call` 中的 `arguments`，采用右侧字典里的值。下列依次为原文给出的两个输入及合并结果。

~~~python
left = {"function_call": {"arguments": None}}
right = {"function_call": {"arguments": "{\n"}}

merged = {"function_call": {"arguments": "{\n"}}
~~~
