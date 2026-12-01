---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer"
title: "ChoiceAnswer"
qualifiedName: "langchain_core.decisions.types.ChoiceAnswer"
descriptionZh: "Choice 选中的标签，以及各标签的概率分布和选中标签的置信度。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L252"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

[`Choice`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice) 选中的标签，以及各标签的概率分布和选中标签的置信度。

## 签名 {#signature}

~~~python
ChoiceAnswer(
    *,
    type: Literal["choice"],
    choice: str,
    probabilities: dict[str, float],
    confidence: float,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/type)：序列化时用来区分答案类型的字段。分类答案使用 `"choice"`。
- <span id="member-choice-1"></span>[`choice`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/choice)：从 `Choice.criteria` 提供的候选项中选中的标签。
- <span id="member-probabilities-2"></span>[`probabilities`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/probabilities)：每个候选标签对应的概率，以标签名为键。
- <span id="member-confidence-3"></span>[`confidence`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/confidence)：对选中标签的置信度，取值范围为 `0` 到 `1`。
