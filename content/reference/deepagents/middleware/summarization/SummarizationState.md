---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationState
title: SummarizationState
kind: class
descriptionZh: 摘要中间件的状态结构。
qualifiedName: deepagents.middleware.summarization.SummarizationState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L230
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

摘要中间件的状态结构。

扩展 `AgentState`，用私有字段跟踪摘要事件。

## 签名 {#signature}

```python
SummarizationState()
```

## 继承 {#extends}

`AgentState`

## 内部追踪 {#internal-state}

`_summarization_event` 保存最近的摘要事件。`_summarization_session_id` 是用于命名历史记录文件的内部 ID，按每次图调用区分，避免并行的子智能体写入同一历史文件。
