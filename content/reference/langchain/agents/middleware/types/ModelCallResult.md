---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelCallResult"
title: "ModelCallResult"
qualifiedName: "langchain.agents.middleware.types.ModelCallResult"
descriptionZh: "模型调用处理器的返回类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L317"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型调用处理器的返回类型。

中间件可以返回以下任一类型：

- `ModelResponse`：完整响应，包含消息和可选的结构化输出。
- `AIMessage`：适用于普通场景的简化返回值。
- `ExtendedModelResponse`：模型响应及一个可选的 `Command`，用于应用额外的状态更新。
这类命令暂不支持 `goto`、`resume` 和 `graph`。使用这些字段会引发 `NotImplementedError`。

## 签名 {#signature}

```python
ModelCallResult = ModelResponse[ResponseT] | AIMessage | ExtendedModelResponse[ResponseT]
```
