---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptMode"
title: "InterruptMode"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.InterruptMode"
descriptionZh: "HITL 的暂停方式：每轮模型交互中断一次（`batched`），或每个需要审查的工具调用单独中断。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L170"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

HITL 的暂停方式：每轮模型交互中断一次（`batched`），或每个需要审查的工具调用单独中断。

## 签名 {#signature}

```python
InterruptMode = Literal['batched', 'per_call']
```
