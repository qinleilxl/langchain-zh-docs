---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS"
title: "OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS"
qualifiedName: "langchain_core.tracers.langchain.OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS"
descriptionZh: "允许覆盖的 LangSmith 专用追踪元数据键列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L42"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

允许覆盖的 LangSmith 专用追踪元数据键列表。

向嵌套运行传递元数据时，通常保留先设置的值。允许列表内的键始终允许由最近一层追踪器配置覆盖，因此子智能体等嵌套调用者可以替换从上层继承的值。

应尽量缩小此允许列表：表中的键不再受到保留首个值的规则保护。只应将专用于 LangSmith 追踪的内部记录的键加入该集合。固定版本包含 `ls_agent_type`。

## 签名 {#signature}

~~~python
OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS: frozenset[str] = frozenset(
    {"ls_agent_type"}
)
~~~
