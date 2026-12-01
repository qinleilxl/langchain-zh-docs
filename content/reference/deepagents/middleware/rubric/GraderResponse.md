---
source: https://reference.langchain.com/python/deepagents/middleware/rubric/GraderResponse
title: GraderResponse
kind: class
descriptionZh: 评分子智能体必须生成的结构化输出。
qualifiedName: deepagents.middleware.rubric.GraderResponse
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/rubric.py#L309
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

评分子智能体必须生成的结构化输出。

调用 `create_agent` 时传入 `response_format=GraderResponse`，让框架自动选择适合底层模型提供商的结构化输出策略。

## 签名 {#signature}

```python
GraderResponse()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-result-0"></span>[`result`](https://reference.langchain.com/python/deepagents/middleware/rubric/GraderResponse/result)（`GraderVerdict`）：本轮评分的最终判定：全部准则通过才用 `"satisfied"`，有至少一条不通过则用 `"needs_revision"`，无法评估则用 `"failed"`。
- <span id="member-explanation-1"></span>[`explanation`](https://reference.langchain.com/python/deepagents/middleware/rubric/GraderResponse/explanation)（`str`）：用一两句话概括判定。需要重试任务时，会作为反馈发给智能体。
- <span id="member-criteria-2"></span>[`criteria`](https://reference.langchain.com/python/deepagents/middleware/rubric/GraderResponse/criteria)（`list[CriterionEval]`）：按评分标准中的顺序给出判定，每条准则恰好对应一项。漏掉或合并准则的结果不可用。每项都包含布尔值 `passed`；未通过时还须包含字符串 `gap`。
