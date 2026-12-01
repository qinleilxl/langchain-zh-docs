---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware/interrupt_mode"
title: "interrupt_mode"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.HumanInTheLoopMiddleware.interrupt_mode"
descriptionZh: "人工审查的中断模式，决定每轮汇总一次（`\"batched\"`），还是逐个工具调用暂停（`\"per_call\"`）。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L579"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工审查的中断模式，决定每轮汇总一次（`"batched"`），还是逐个工具调用暂停（`"per_call"`）。

## 签名 {#signature}

```python
self.interrupt_mode = interrupt_mode
```
