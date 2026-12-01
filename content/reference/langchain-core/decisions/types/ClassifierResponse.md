---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse"
title: "ClassifierResponse"
qualifiedName: "langchain_core.decisions.types.ClassifierResponse"
descriptionZh: "一次分类请求返回的带类型的答案和元数据。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L335"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

一次分类请求返回的带类型的答案和元数据。

可通过 `answers` 访问所有答案，也可通过 `nouls`、`choices`、`scores` 或 `boxes` 按答案类型查看。所有映射均保留 `ClassifierRequest.questions` 中传入的原始问题 ID。

## 签名 {#signature}

~~~python
ClassifierResponse(
    *,
    model: str,
    answers: dict[str, Answer],
    usage: UsageMetadata | None = None,
    request_id: str | None = None,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model-0"></span>[`model`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/model)：回答该请求的模型名称。
- <span id="member-answers-1"></span>[`answers`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/answers)：所有答案，以原始问题 ID 为键。
- <span id="member-usage-2"></span>[`usage`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/usage)：提供方报告的请求 token 用量；未报告时为 `None`。
- <span id="member-request_id-3"></span>[`request_id`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/request_id)：提供方的请求 ID，可在联系提供方支持团队排查问题时使用。
- <span id="member-nouls-4"></span>[`nouls`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/nouls)：二元问题的答案映射，以原始问题 ID 为键。
- <span id="member-choices-5"></span>[`choices`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/choices)：分类问题的答案映射，以原始问题 ID 为键。
- <span id="member-scores-6"></span>[`scores`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/scores)：评分问题的答案映射，以原始问题 ID 为键。
- <span id="member-boxes-7"></span>[`boxes`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/boxes)：图像定位问题的答案映射，以原始问题 ID 为键。
