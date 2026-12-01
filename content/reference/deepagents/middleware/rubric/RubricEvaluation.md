---
source: https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation
title: RubricEvaluation
kind: class
descriptionZh: 一轮评分结果，每轮都会追加到 _rubric_evaluations。
qualifiedName: deepagents.middleware.rubric.RubricEvaluation
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/rubric.py#L219
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

一轮评分结果，每轮都会追加到 `_rubric_evaluations`。

`_build_evaluation` 和 `_handle_grader_exception` 总会填齐所有字段，使用方无需逐项检查是否存在。

## 签名 {#signature}

```python
RubricEvaluation()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    grading_run_id: str,
    iteration: int,
    result: RubricResult,
    explanation: str,
    criteria: list[CriterionEval],
    unverified: bool,
)
```

## 字段与属性 {#properties}

- <span id="member-grading_run_id-0"></span>[`grading_run_id`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/grading_run_id)（`str`）：同一次评分过程中的所有评估共享的标识符。调用方更换评分标准，或在评分结束后重新使用同一评分标准时，将开始新的评分过程。
- <span id="member-iteration-1"></span>[`iteration`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/iteration)（`int`）：当前评分过程中本轮的序号，从 0 开始。
- <span id="member-result-2"></span>[`result`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/result)（`RubricResult`）：评分子智能体在本轮给出的最终判定。
- <span id="member-explanation-3"></span>[`explanation`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/explanation)（`str`）：评分子智能体给出的自由文本摘要。
- <span id="member-criteria-4"></span>[`criteria`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/criteria)（`list[CriterionEval]`）：每项准则的判定。
- <span id="member-unverified-5"></span>[`unverified`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricEvaluation/unverified)（`bool`）：是否因评分不完整而下调了 `"satisfied"` 判定。如果评分子智能体两次返回的准则数量都未通过覆盖检查，则把 `"satisfied"` 改为 `"needs_revision"` 并设此字段为 `True`。最后一轮中，判定还会改为 `"max_iterations_reached"`，此标志仍为 `True`。如果原判定已是 `"needs_revision"`，即使漏评准则，也未宣称全部达标，因此不会改写判定，此字段也保持 `False`。
