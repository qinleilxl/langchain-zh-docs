---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Choice"
title: "Choice"
qualifiedName: "langchain_core.decisions.types.Choice"
descriptionZh: "从一组给定的候选标签中选择一个。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从一组给定的候选标签中选择一个。

适用于候选项没有先后顺序的分类判断，例如分派客服请求、识别文档类型或判断意图。答案包含选中的标签、每个候选标签的概率以及选中标签的置信度。

## 示例：分派客服请求 {#examples}

```python
from langchain_core.decisions import Choice

response = classifier.invoke(
    {
        "state": "Stripe fails whenever I connect my account.",
        "questions": {
            "department": Choice(
                instructions="Which team should handle this request?",
                criteria={
                    "billing": "Payment, invoice, or subscription issues.",
                    "technical": "Product bugs or integration failures.",
                    "sales": "Pricing or purchasing questions.",
                },
            )
        },
    }
)
department = response.choices["department"]

if department.confidence >= 0.7:
    route_to(department.choice)
else:
    route_to_human_triage()
```

## 签名 {#signature}

~~~python
Choice(
    *,
    type: Literal["choice"] = "choice",
    criteria: dict[str, JsonValue],
    instructions: Content,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice/model_config)：Pydantic 模型配置，禁止传入未定义字段。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice/type)：序列化时用来区分问题类型的字段。分类问题使用 `"choice"`。
- <span id="member-criteria-2"></span>[`criteria`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice/criteria)：将各个候选标签映射到相应的说明，至少提供一项。
- <span id="member-instructions-3"></span>[`instructions`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice/instructions)：完整说明要针对输入状态作出什么分类判断。
