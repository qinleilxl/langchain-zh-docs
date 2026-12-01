---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria"
title: "NoulCriteria"
qualifiedName: "langchain_core.decisions.types.NoulCriteria"
descriptionZh: "为 Noul 问题的肯定和否定结果提供可选说明。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L43"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为 [`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul) 问题的肯定和否定结果提供可选说明。

如果仅靠问题指令还不能明确区分两种结果，可在这里补充判断标准。两个字段都接受可用 JSON 表示的内容，例如简短说明或结构化示例。

## 签名 {#signature}

~~~python
NoulCriteria(
    *,
    true: JsonValue = None,
    false: JsonValue = None,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria/model_config)：Pydantic 模型配置，禁止传入未定义字段，并允许使用字段名填充。
- <span id="member-true-1"></span>[`true`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria/true)：对“是”的含义作出说明；无需补充时为 `None`。
- <span id="member-false-2"></span>[`false`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria/false)：对“否”的含义作出说明；无需补充时为 `None`。
