---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer"
title: "ScoreAnswer"
qualifiedName: "langchain_core.decisions.types.ScoreAnswer"
descriptionZh: "Score 的期望分数、评分标准、概率分布和置信度。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L276"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

[`Score`](https://reference.langchain.com/python/langchain-core/decisions/types/Score) 的期望分数、评分标准、概率分布和置信度。

## 签名 {#signature}

~~~python
ScoreAnswer(
    *,
    type: Literal["score"],
    score: float,
    legend: dict[int, JsonValue],
    probabilities: dict[int, float],
    confidence: float,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/type)：序列化时用来区分答案类型的字段。有序评分答案使用 `"score"`。
- <span id="member-score-1"></span>[`score`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/score)：按有序标准得到的等级期望值。
- <span id="member-legend-2"></span>[`legend`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/legend)：原始的评分标准说明，以从零开始的整数等级为键。
- <span id="member-probabilities-3"></span>[`probabilities`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/probabilities)：各评分等级的概率分布，以从零开始的整数等级为键。
- <span id="member-confidence-4"></span>[`confidence`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/confidence)：根据等级分布得到的置信度，取值范围为 `0` 到 `1`。
