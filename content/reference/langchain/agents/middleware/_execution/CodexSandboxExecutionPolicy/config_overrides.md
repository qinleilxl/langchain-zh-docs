---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/config_overrides"
title: "config_overrides"
qualifiedName: "langchain.agents.middleware._execution.CodexSandboxExecutionPolicy.config_overrides"
descriptionZh: "传给 Codex CLI 的配置覆盖项。未提供时，每个策略实例获得自己的空字典。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L208"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

传给 Codex CLI 的配置覆盖项。未提供时，每个策略实例获得自己的空字典。

## 签名 {#signature}

```python
config_overrides: Mapping[str, typing.Any] = field(default_factory=dict)
```
