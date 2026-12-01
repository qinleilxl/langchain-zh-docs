---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config"
title: "hook_config"
qualifiedName: "langchain.agents.middleware.types.hook_config"
descriptionZh: "用于配置中间件方法中钩子行为的装饰器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L881"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于配置中间件方法中钩子行为的装饰器。

在中间件类的 `before_model` 或 `after_model` 方法上使用此装饰器可配置其行为。目前支持指定可跳转到的节点，从而在智能体图中建立条件边。

## 签名 {#signature}

```python
def hook_config(
    *,
    can_jump_to: list[JumpTo] | None = None,
) -> Callable[[CallableT], CallableT]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="can_jump_to"></span>`can_jump_to` | `list[JumpTo] \| None` | 否 | 可选的跳转目标列表。`'tools'` 跳转到工具节点，`'model'` 跳回模型节点，`'end'` 结束图的运行。默认值：`None`。 |

## 返回值 {#returns}

`Callable[[CallableT], CallableT]`

将配置写入方法元数据的装饰函数。

## 示例 {#examples}

<details>
<summary>在类的方法上使用该装饰器</summary>

```python
class MyMiddleware(AgentMiddleware):
    @hook_config(can_jump_to=["end", "model"])
    def before_model(self, state: AgentState) -> dict[str, Any] | None:
        if some_condition(state):
            return {"jump_to": "end"}
        return None
```

也可以在 `before_model` 或 `after_model` 装饰器上使用 `can_jump_to` 参数：

```python
@before_model(can_jump_to=["end"])
def conditional_middleware(state: AgentState) -> dict[str, Any] | None:
    if should_exit(state):
        return {"jump_to": "end"}
    return None
```

</details>

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
