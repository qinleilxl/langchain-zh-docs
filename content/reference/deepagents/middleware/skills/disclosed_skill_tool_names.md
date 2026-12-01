---
source: https://reference.langchain.com/python/deepagents/middleware/skills/disclosed_skill_tool_names
title: disclosed_skill_tool_names
kind: function
descriptionZh: 返回最近一次模型调用中提供给模型的技能工具名。
qualifiedName: deepagents.middleware.skills.disclosed_skill_tool_names
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/skills.py#L1414
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

返回最近一次模型调用中提供给模型的技能工具名。

中间件若自行控制工具调用，可用此函数放行模型已经见过的技能工具。结果不含智能体自己的延迟公开工具，即使这些工具由技能公开。

## 签名 {#signature}

```python
disclosed_skill_tool_names(
    state: Mapping[str, object],
) -> frozenset[str]
```

## 参数 {#parameters}

- `state`：智能体状态，例如 `wrap_tool_call` 中的 `request.state`。

## 返回值 {#returns}

技能工具名组成的 `frozenset[str]`。如果没有已公开的技能工具，返回空集合。
