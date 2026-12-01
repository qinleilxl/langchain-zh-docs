---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/config"
title: "config"
qualifiedName: "langchain.agents.middleware.auto_mode.AutoModeMiddleware.config"
descriptionZh: "经校验的 Auto Mode 配置，包含需要分类的工具、分类指令和判定标准。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L136"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

经校验的 Auto Mode 配置，包含需要分类的工具、分类指令和判定标准。

## 签名 {#signature}

```python
self.config = _AutoModeConfig.model_validate({'tools': tools, 'instructions': instructions, 'criteria': criteria})
```
