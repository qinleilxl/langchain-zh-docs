---
source: https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent
title: CompiledSubAgent
kind: class
descriptionZh: 配置已编译的可运行子智能体。
status: translated
qualifiedName: deepagents.middleware.subagents.CompiledSubAgent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L269
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

预编译子智能体的配置。

> **说明：** `runnable` 的状态架构必须包含 `messages` 键，这样子智能体才能把结果传回主智能体。
>
> `CompiledSubAgent` 的可运行对象会原样使用，不继承 `create_deep_agent(state_schema=...)`。需要自定义状态字段时，请自行使用兼容的状态架构编译该对象。

子智能体完成后，父智能体会读取其返回的状态。如果 `structured_response` 不是 `None`，则将它序列化为 JSON 并用作 `ToolMessage` 的内容；否则，用最后一条非空 `AIMessage` 的文本。

## 签名 {#signature}

```python
CompiledSubAgent()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    name: str,
    description: str,
    runnable: Runnable,
    mode: NotRequired[Literal['isolated', 'fork']],
)
```

| 名称 | 类型 |
|------|------|
| `name` | `str` |
| `description` | `str` |
| `runnable` | `Runnable` |
| `mode` | `NotRequired[Literal['isolated', 'fork']]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name: str`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent/name)：子智能体的唯一标识符。
- <span id="member-description-1"></span>[`description: str`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent/description)：说明子智能体能做什么；主智能体根据它判断何时委派任务。
- <span id="member-runnable-2"></span>[`runnable: Runnable`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent/runnable)：自定义智能体实现。可以用 LangChain 的 `create_agent()` 创建，也可以用 LangGraph 自定义图。若采用自定义图，状态架构必须包含 `messages`，以便将结果传回主智能体。
- <span id="member-mode-3"></span>[`mode: NotRequired[Literal['isolated', 'fork']]`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent/mode)：设为 `fork` 时继承父智能体的对话，但不更改可运行对象的提示词。作为对照，声明式 `SubAgent` 的分叉会继承完整状态，包括私有键。

## 相关指南 {#related-docs}

- [人工审批](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop)
