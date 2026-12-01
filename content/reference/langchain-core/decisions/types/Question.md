---
kind: "type"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Question"
title: "Question"
qualifiedName: "langchain_core.decisions.types.Question"
descriptionZh: "决策模型接受的各类问题组成的可辨识联合类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L224"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

决策模型接受的各类问题组成的可辨识联合类型。

Pydantic 根据 `type` 字段在 [`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul)、[`Choice`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice)、[`Score`](https://reference.langchain.com/python/langchain-core/decisions/types/Score) 和 [`Box`](https://reference.langchain.com/python/langchain-core/decisions/types/Box) 之间选择具体类型。

## 签名 {#signature}

~~~python
Question = Annotated[Noul | Choice | Score | Box, Field(discriminator="type")]
~~~
