---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Choice/criteria"
title: "criteria"
qualifiedName: "langchain_core.decisions.types.Choice.criteria"
descriptionZh: "将各个候选标签映射到相应的说明，至少提供一项。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L149"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将各个候选标签映射到相应的说明，至少提供一项。

说明可以是文本、结构化 JSON 或 `None`。如果现有选项可能无法覆盖所有输入，可以添加 `other` 或 `none_of_the_above` 等标签。

## 签名 {#signature}

~~~python
criteria: dict[str, JsonValue] = Field(min_length=1)
~~~
