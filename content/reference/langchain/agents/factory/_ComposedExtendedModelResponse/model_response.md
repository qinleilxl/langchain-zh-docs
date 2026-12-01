---
source: "https://reference.langchain.com/python/langchain/agents/factory/_ComposedExtendedModelResponse/model_response"
title: "model_response"
kind: "attribute"
descriptionZh: "组合多个中间件后的模型响应。"
qualifiedName: "langchain.agents.factory._ComposedExtendedModelResponse.model_response"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L86"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

组合多个中间件后的模型响应。

## 签名 {#signature}

```python
model_response: ModelResponse[ResponseT]
```

这是 `_ComposedExtendedModelResponse` 内部结果中的底层 `ModelResponse`；各层产生的命令单独保存在 [`commands`](https://reference.langchain.com/python/langchain/agents/factory/_ComposedExtendedModelResponse/commands)。
