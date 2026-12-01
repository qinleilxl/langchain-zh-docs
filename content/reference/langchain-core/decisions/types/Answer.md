---
kind: "type"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Answer"
title: "Answer"
qualifiedName: "langchain_core.decisions.types.Answer"
descriptionZh: "决策模型返回的各类答案组成的可辨识联合类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L328"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

决策模型返回的各类答案组成的可辨识联合类型。

Pydantic 根据 `type` 字段在 [`NoulAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer)、[`ChoiceAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer)、[`ScoreAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer) 和 [`BoxAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer) 之间选择具体类型。

## 签名 {#signature}

~~~python
Answer = Annotated[
    NoulAnswer | ChoiceAnswer | ScoreAnswer | BoxAnswer,
    Field(discriminator="type"),
]
~~~
