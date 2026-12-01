---
source: https://reference.langchain.com/python/deepagents/middleware/subagents/create_sub_agent
title: create_sub_agent
kind: function
descriptionZh: 从未编译的 SubAgent 配置创建可运行的子智能体。
qualifiedName: deepagents.middleware.subagents.create_sub_agent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L618
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

从未编译的 [`SubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent) 配置创建可运行的子智能体。

未编译的配置共用此入口调用 `create_agent`。调用方已经构建的 [`CompiledSubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent) 则由 [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware) 单独处理。

## 签名 {#signature}

```python
create_sub_agent(
    spec: SubAgent,
    *,
    state_schema: type | None = None,
    response_format: ResponseFormat[Any] | type | dict[str, Any] | None = None,
) -> Runnable
```

## 参数 {#parameters}

- `spec`：要编译的子智能体配置，必须指定 `model` 和 `tools`。
- `state_schema`：创建子智能体时传给 `create_agent` 的图状态基础类型。可省略。
- `response_format`：可选。为此子智能体实例覆盖响应格式。

## 返回值 {#returns}

可供任务工具调用的 `Runnable`。

## 异常 {#raises}

如果 `spec` 缺少 `model` 或 `tools`，抛出 `ValueError`。
