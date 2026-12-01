---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Noul"
title: "Noul"
qualifiedName: "langchain_core.decisions.types.Noul"
descriptionZh: "提出一个二元问题，获取答案为“是”的概率。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提出一个二元问题，获取答案为“是”的概率。

当应用需要直接使用概率时，可选用 [`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul)，例如判断一条消息是否在报告故障或要求退款。接近 `1` 表示很可能为“是”，接近 `0` 表示很可能为“否”，接近 `0.5` 则表示难以判断。答案不另设置信度字段。

## 示例：判断客服请求是否紧急 {#examples}

```python
from langchain_core.decisions import Noul

response = classifier.invoke(
    {
        "state": "Production is down. Please help immediately.",
        "questions": {
            "urgent": Noul(
                instructions="Does this message require an urgent response?"
            )
        },
    }
)
urgency = response.nouls["urgent"].noul

if urgency >= 0.8:
    page_on_call_engineer()
```

## 签名 {#signature}

~~~python
Noul(
    *,
    type: Literal["noul"] = "noul",
    instructions: Content,
    criteria: NoulCriteria | None = None,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul/model_config)：Pydantic 模型配置，禁止传入未定义字段。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul/type)：序列化时用来区分问题类型的字段。二元问题使用 `"noul"`。
- <span id="member-instructions-2"></span>[`instructions`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul/instructions)：说明要针对输入状态作出什么二元判断。
- <span id="member-criteria-3"></span>[`criteria`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul/criteria)：可选的判断标准，说明“是”和“否”分别指什么。
