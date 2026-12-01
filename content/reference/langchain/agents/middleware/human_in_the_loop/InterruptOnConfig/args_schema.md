---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/args_schema"
title: "args_schema"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.InterruptOnConfig.args_schema"
descriptionZh: "未使用：两种模式下，中间件都不会将此值告知审查者。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L351"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

未使用：两种模式下，中间件都不会将此值告知审查者。

在 `per_call` 模式下，中断的 `response_schema` 会改为展示工具自身的参数模式。

## 签名 {#signature}

```python
args_schema: NotRequired[dict[str, Any]]
```
