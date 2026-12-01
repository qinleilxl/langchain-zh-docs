---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Score"
title: "Score"
qualifiedName: "langchain_core.decisions.types.Score"
descriptionZh: "按一组有序的评分标准评估状态。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L160"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按一组有序的评分标准评估状态。

适用于可以划分为多个等级的情况，例如严重程度、紧急程度或客户不满程度。等级按传入顺序从零编号。返回的分数是等级的期望值，可能介于两个整数之间；完整的概率分布也会保留，供应用自定义决策逻辑。

## 示例：为客户不满程度评分 {#examples}

```python
from langchain_core.decisions import Score

response = classifier.invoke(
    {
        "state": "This has failed three times. Fix it now.",
        "questions": {
            "frustration": Score(
                instructions="How frustrated does the customer appear?",
                criteria=[
                    "Calm and neutral.",
                    "Concerned but civil.",
                    "Very angry or using strong language.",
                ],
            )
        },
    }
)
frustration = response.scores["frustration"]

print(frustration.score)  # May be fractional, for example 1.35.
print(frustration.legend)  # The original zero-based rubric.
print(frustration.probabilities)  # Probability for each rubric level.
```

## 签名 {#signature}

~~~python
Score(
    *,
    type: Literal["score"] = "score",
    criteria: list[JsonValue],
    instructions: Content,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/decisions/types/Score/model_config)：Pydantic 模型配置，禁止传入未定义字段。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/Score/type)：序列化时用来区分问题类型的字段。有序评分问题使用 `"score"`。
- <span id="member-criteria-2"></span>[`criteria`](https://reference.langchain.com/python/langchain-core/decisions/types/Score/criteria)：按顺序列出的评分等级说明，至少两项，从零开始编号。
- <span id="member-instructions-3"></span>[`instructions`](https://reference.langchain.com/python/langchain-core/decisions/types/Score/instructions)：完整说明要针对输入状态作出什么有序判断。
