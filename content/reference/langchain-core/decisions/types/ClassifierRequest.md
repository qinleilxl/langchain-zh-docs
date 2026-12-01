---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest"
title: "ClassifierRequest"
qualifiedName: "langchain_core.decisions.types.ClassifierRequest"
descriptionZh: "调用决策模型一次所需的完整输入。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L228"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

调用决策模型一次所需的完整输入。

把状态和问题一起作为 Runnable 的输入，使两者都能参与组合、批处理和追踪。

## 签名 {#signature}

~~~python
class ClassifierRequest(TypedDict):
    state: State
    questions: Mapping[str, Question]
~~~

## 继承关系 {#extends}

- `typing_extensions.TypedDict`

<span id="member-__init__-0"></span>

## 构造方式 {#constructors}

~~~python
ClassifierRequest(
    *,
    state: State,
    questions: Mapping[str, Question],
)
~~~

构造结果是普通字典。类型声明要求同时提供 `state` 和 `questions`；`TypedDict` 本身不做运行时校验。

## 属性 {#properties}

- <span id="member-state-0"></span>[`state`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest/state)：要分类的文本、结构化 JSON 或 LangChain 消息。
- <span id="member-questions-1"></span>[`questions`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest/questions)：从答案 ID 到带类型的分类问题的非空映射。
