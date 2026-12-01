---
source: https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware
title: HumanInTheLoopMiddleware
kind: class
descriptionZh: 暂停智能体，在指定工具调用执行前等待人工复核。
qualifiedName: langchain.agents.middleware.human_in_the_loop.HumanInTheLoopMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L398
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
HumanInTheLoopMiddleware(
    interrupt_on: dict[str, bool | InterruptOnConfig],
    *,
    description_prefix: str = "Tool execution requires approval",
    edit_notice: str | None = _EDIT_NOTICE,
    interrupt_mode: InterruptMode = "batched",
)
```

## 参数 {#parameters}

### `interrupt_on` {#interrupt_on}

必填。该字典按工具名指定审核策略。没有配置的工具默认放行，和显式设置为 `False` 一样。设为 `True` 时，允许批准（`approve`）、编辑（`edit`）、拒绝（`reject`）或直接提供工具回复（`respond`）。传入 `InterruptOnConfig` 可限定允许的决定，提供自定义 `description`，或用 `when` 谓词决定本次调用是否需要审核。

### `description_prefix` {#description_prefix}

默认 `"Tool execution requires approval"`。生成审核请求时采用的描述前缀。如果该工具已在 `InterruptOnConfig` 中设置 `description`，则不使用这个前缀。

### `edit_notice` {#edit_notice}

默认 `_EDIT_NOTICE`。人工修改工具调用后，放在执行结果前的说明，用于告知模型实际执行内容可能不同于其原请求。传 `None` 不添加。

### `interrupt_mode` {#interrupt_mode}

- `"batched"`（默认）：模型每轮产生一次中断，所有需要复核的调用放在 [`HITLRequest`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLRequest) 中。用一个 `HITLResponse` 恢复，决定按调用原来的顺序传入。
- `"per_call"`：每个需要复核的工具调用各自产生一个 `ToolApprovalRequest`。用中断 ID 对应的单条 `Decision` 恢复。每条中断的 `response_schema` 描述该工具允许的决定。上游计划在下一主版本将其改为默认模式。

两种模式都使用 LangGraph 中断，因此需要为智能体设置检查点保存器。异步运行需要 Python 3.11 或更新版本。

## 单独审核时的注意事项 {#per-call}

`per_call` 模式下，修改后的调用必须保留原工具名，并通过相应工具的参数校验；JSON Schema 形式的工具参数会显示在响应模式里，但不会按 Pydantic 模型规则校验。非法回答会引发 `pydantic.ValidationError`，不会记录该答案。若一并提交多条答案，其中一条无效时，其他工具可能已执行；再次提交前先核对，以免重复执行。

将此中间件放在工具重试和错误处理中间件之前。恢复时，在审核中间件之前的包装钩子可能执行到中断处；这些钩子不应在调用 `handler` 前产生副作用。不要在自行通过 `after_model` 中断的子类上启用这一模式。

## 示例 {#examples}

以下示例使用批量审核模式，只批准一个待复核动作：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain_core.tools import tool
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command

@tool
def format_title(title: str) -> str:
    """将输入整理为标题格式。"""
    return title.strip().title()

agent = create_agent(
    "openai:gpt-5.5",
    tools=[format_title],
    middleware=[HumanInTheLoopMiddleware(
        interrupt_on={"format_title": {"allowed_decisions": ["approve", "reject"]}},
    )],
    checkpointer=InMemorySaver(),
)
config = {"configurable": {"thread_id": "format-title-demo"}}
result = agent.invoke(
    {"messages": [{"role": "user", "content": "请调用工具处理标题 getting started。"}]},
    config=config,
)

if result.get("__interrupt__"):
    # 先把中断内容展示给审核者，这里用一条批准决定演示恢复调用。
    first_interrupt = result["__interrupt__"][0]
    if len(first_interrupt.value["action_requests"]) == 1:
        result = agent.invoke(
            Command(resume={"decisions": [{"type": "approve"}]}),
            config=config,
        )
```

本页覆盖公开构造参数、常见配置和恢复方式。各级钩子和继承成员的完整签名可见英文原文。进一步阅读：[人工复核指南](/docs/human-in-the-loop/)。
