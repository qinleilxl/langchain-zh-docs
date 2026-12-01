---
source: https://reference.langchain.com/python/deepagents/middleware/rubric/RubricState
title: RubricState
kind: class
descriptionZh: RubricMiddleware 的状态结构。
qualifiedName: deepagents.middleware.rubric.RubricState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/rubric.py#L260
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`RubricMiddleware`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware) 的状态结构。

本中间件添加的字段里，只有 `rubric` 属于公开的输入输出结构。调用方写入评分标准，再从 `messages` 读取智能体改进后的答复。

状态、轮次、累计评分和评分过程跟踪字段都标为 [`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr)，不会出现在公开输入输出结构中。测试、评估及可观测性工具仍可通过 `on_evaluation` 回调、`rubric_evaluation_*` 流事件，或在有检查点的会话线程上调用 `agent.get_state(config).values` 来读取。

## 签名 {#signature}

```python
RubricState()
```

## 继承 {#extends}

`AgentState`

## 字段与属性 {#properties}

- <span id="member-rubric-0"></span>[`rubric`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricState/rubric)（`NotRequired[str]`）：由调用方提供的评分标准，描述达到什么要求才算完成。
