---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig"
title: "InterruptOnConfig"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.InterruptOnConfig"
descriptionZh: "需要人工参与的操作所用的配置。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L306"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

需要人工参与的操作所用的配置。

这是 `HumanInTheLoopMiddleware.__init__` 方法采用的配置格式。

## 签名 {#signature}

```python
class InterruptOnConfig(TypedDict):
    allowed_decisions: list[DecisionType]
    description: NotRequired[str | _DescriptionFactory]
    args_schema: NotRequired[dict[str, Any]]
    when: NotRequired[Callable[[ToolCallRequest], bool]]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `allowed_decisions` | `list[DecisionType]` |
| `description` | `NotRequired[str \| _DescriptionFactory]` |
| `args_schema` | `NotRequired[dict[str, Any]]` |
| `when` | `NotRequired[Callable[[ToolCallRequest], bool]]` |

## 属性 {#properties}

- <span id="member-allowed_decisions-0"></span>[`allowed_decisions`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/allowed_decisions)：此操作允许的决定。
- <span id="member-description-1"></span>[`description`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/description)：请求人工输入时附带的说明。
- <span id="member-args_schema-2"></span>[`args_schema`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/args_schema)：未使用：两种模式下，中间件都不会将此值告知审查者。
- <span id="member-when-3"></span>[`when`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/when)：可选的判断函数，用于决定某次工具调用是否应该中断。
