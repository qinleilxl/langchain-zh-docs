---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks"
title: "Callbacks"
qualifiedName: "langchain_core.callbacks.base.Callbacks"
descriptionZh: "用于配置回调的类型别名。可传入处理器列表、回调管理器或 `None`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1229"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于配置回调的类型别名。可传入处理器列表、回调管理器或 `None`。

## 签名 {#signature}

```python
Callbacks = list[BaseCallbackHandler] | BaseCallbackManager | None
```

## 相关指南 {#related-docs}

- [通过 @langchain/mcp-adapters 1.x 使用模型上下文协议（MCP）](https://docs.langchain.com/oss/javascript/langchain/mcp-v1)
