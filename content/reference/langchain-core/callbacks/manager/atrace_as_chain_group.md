---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/atrace_as_chain_group"
title: "atrace_as_chain_group"
qualifiedName: "langchain_core.callbacks.manager.atrace_as_chain_group"
descriptionZh: "在上下文管理器内取得链组的异步回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L141"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在上下文管理器内取得链组的异步回调管理器。

当多个异步调用未组合到同一条链中时，也可以用它把这些调用归到同一次运行中。

## 签名 {#signature}

```python
@asynccontextmanager
async def atrace_as_chain_group(
    group_name: str,
    callback_manager: AsyncCallbackManager | None = None,
    *,
    inputs: dict[str, Any] | None = None,
    project_name: str | None = None,
    address: AgentAddress | None = None,
    example_id: str | UUID | None = None,
    run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
) -> AsyncGenerator[AsyncCallbackManagerForChainGroup, None]:
    ...
```

## 说明 {#description}

**说明**

若要在 LangSmith 中查看跟踪记录，必须将环境变量 `LANGCHAIN_TRACING_V2` 设为 `true`。

**示例**

```python
llm_input = "Foo"
async with atrace_as_chain_group(
    "group_name", inputs={"input": llm_input}
) as manager:
    # Use the async callback manager for the chain group
    res = await llm.ainvoke(llm_input, {"callbacks": manager})
    await manager.on_chain_end({"output": res})
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="group_name"></span>`group_name` | `str` | 是 | 链组的名称。 |
| <span id="callback_manager"></span>`callback_manager` | `AsyncCallbackManager \| None` | 否 | 要使用的异步回调管理器，用于管理跟踪及其他回调行为。默认值：`None`。 |
| <span id="inputs"></span>`inputs` | `dict[str, Any] \| None` | 否 | 链组的输入。默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `str \| None` | 否 | 项目名称。默认值：`None`。 |
| <span id="address"></span>`address` | `AgentAddress \| None` | 否 | 将跟踪记录发送到指定的智能体地址，而不是项目。此功能处于测试阶段，LangSmith 工作区必须已启用智能体寻址。默认值：`None`。 |
| <span id="example_id"></span>`example_id` | `str \| UUID \| None` | 否 | 示例的 ID。默认值：`None`。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 要应用到所有运行且可由后续运行继承的标签。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 适用于所有运行的元数据。默认值：`None`。 |

## 产出值 {#yields}

用于链组的异步回调管理器。

上游示例假定已有 `llm` 实例，并须在异步上下文中执行。
