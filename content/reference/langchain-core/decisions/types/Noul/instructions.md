---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Noul/instructions"
title: "instructions"
qualifiedName: "langchain_core.decisions.types.Noul.instructions"
descriptionZh: "说明要针对输入状态作出什么二元判断。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L96"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

说明要针对输入状态作出什么二元判断。

可以传入文本或结构化 JSON。即使 `ClassifierRequest.questions` 中的问题 ID 看起来足够明确，也应在此处写出完整问题。

## 签名 {#signature}

~~~python
instructions: Content
~~~
