---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/dynamic_prompt"
title: "dynamic_prompt"
qualifiedName: "langchain.agents.middleware.types.dynamic_prompt"
descriptionZh: "动态生成模型系统提示词的装饰器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L1706"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

动态生成模型系统提示词的装饰器。

此便捷装饰器通过 `wrap_model_call` 创建专门生成动态提示词的中间件。被装饰的函数返回的字符串会设置为模型请求的系统提示词。

## 签名 {#signature}

```python
def dynamic_prompt(
    func: _CallableReturningSystemMessage[ContextT] | None = None,
) -> Callable[[_CallableReturningSystemMessage[ContextT]], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]:
    ...
```

## 说明 {#description}

**被装饰的函数应返回以下任一值：**

- `str`：要用于模型请求的系统提示词。
- `SystemMessage`：要用于模型请求的完整系统消息。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `_CallableReturningSystemMessage[ContextT] \| None` | 否 | 要装饰的函数，必须接受 `request: ModelRequest`，即包含状态和运行时对象的模型请求。默认值：`None`。 |

## 返回值 {#returns}

`Callable[[_CallableReturningSystemMessage[ContextT]], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]`

直接传入函数时返回 `AgentMiddleware` 实例，否则返回可用于函数的装饰器。

## 示例 {#examples}

基本用法：生成动态提示词。

```python
@dynamic_prompt
def my_prompt(request: ModelRequest) -> str:
    user_name = request.runtime.context.get("user_name", "User")
    return f"You are a helpful assistant helping {user_name}."
```

根据状态定制提示词。

```python
@dynamic_prompt
def context_aware_prompt(request: ModelRequest) -> str:
    msg_count = len(request.state["messages"])
    if msg_count > 10:
        return "You are in a long conversation. Be concise."
    return "You are a helpful assistant."
```

与智能体配合使用。

```python
agent = create_agent(model, middleware=[my_prompt])
```

## 相关指南 {#related-docs}

- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
