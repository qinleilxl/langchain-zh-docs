---
source: "https://reference.langchain.com/python/langchain/agents/factory/STRUCTURED_OUTPUT_ERROR_TEMPLATE"
title: "STRUCTURED_OUTPUT_ERROR_TEMPLATE"
kind: "constant"
descriptionZh: "工具调用策略重试结构化输出时使用的默认错误消息模板。"
qualifiedName: "langchain.agents.factory.STRUCTURED_OUTPUT_ERROR_TEMPLATE"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L128"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

工具调用策略重试结构化输出时使用的默认错误消息模板。

## 签名 {#signature}

```python
STRUCTURED_OUTPUT_ERROR_TEMPLATE = 'Error: {error}\n Please fix your mistakes.'
```

智能体把异常文本填入 `{error}`，并要求模型修正输出。适用条件由 [`ToolStrategy.handle_errors`](https://reference.langchain.com/python/langchain/agents/structured_output/ToolStrategy/handle_errors) 决定。
