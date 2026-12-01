---
source: https://reference.langchain.com/python/deepagents/middleware/rubric/CriterionPass
title: CriterionPass
kind: class
descriptionZh: 评分子智能体对一条通过的准则给出的判定。
qualifiedName: deepagents.middleware.rubric.CriterionPass
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/rubric.py#L186
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

评分子智能体对一条通过的准则给出的判定。

## 签名 {#signature}

```python
CriterionPass()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    name: Annotated[str, Field(description=_CRITERION_NAME_DESCRIPTION)],
    passed: Literal[True],
)
```

## 字段与属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/deepagents/middleware/rubric/CriterionPass/name)（`Annotated[str, Field(description=_CRITERION_NAME_DESCRIPTION)]`）：说明此准则检查什么。
- <span id="member-passed-1"></span>[`passed`](https://reference.langchain.com/python/deepagents/middleware/rubric/CriterionPass/passed)（`Literal[True]`）：此判定类型的区分字段，固定为 `True`。不包含 `gap`。
