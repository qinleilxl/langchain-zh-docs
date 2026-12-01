---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator/model"
title: "model"
qualifiedName: "langchain.agents.middleware.tool_emulator.LLMToolEmulator.model"
descriptionZh: "生成模拟工具响应的聊天模型。以下赋值是未指定模型时使用的旧默认路径；建议显式传入 `model`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_emulator.py#L123"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

生成模拟工具响应的聊天模型。以下赋值是未指定模型时使用的旧默认路径；建议显式传入 `model`。

## 签名 {#signature}

```python
self.model = init_chat_model(_DEFAULT_EMULATOR_MODEL, temperature=1)
```
