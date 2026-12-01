---
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit"
title: "ClearToolUsesEdit"
kind: "class"
descriptionZh: "配置如何在超过 token 阈值时清理工具输出。"
qualifiedName: "langchain.agents.middleware.context_editing.ClearToolUsesEdit"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L58"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

配置如何在超过 token 阈值时清理工具输出。

这是 [`ContextEditingMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware) 支持的上下文编辑策略。超过阈值后，它会从较早的工具结果开始清理，用占位文本替代结果内容，同时保留最近的工具结果和明确排除的工具结果。

## 签名 {#signature}

```python
ClearToolUsesEdit(
    self,
    trigger: int = 100000,
    clear_at_least: int = 0,
    keep: int = 3,
    clear_tool_inputs: bool = False,
    exclude_tools: Sequence[str] = (),
    placeholder: str = DEFAULT_TOOL_PLACEHOLDER,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="trigger"></span>`trigger` | `int` | 否 | 触发编辑的 token 数阈值；总数超过该值才会开始清理。 默认值：`100000`。 |
| <span id="clear_at_least"></span>`clear_at_least` | `int` | 否 | 执行编辑时希望至少腾出的 token 数。设为正数时，达到该数值便停止清理；默认 `0` 不设置这个停止条件。 默认值：`0`。 |
| <span id="keep"></span>`keep` | `int` | 否 | 必须保留的最近工具结果数量。 默认值：`3`。 |
| <span id="clear_tool_inputs"></span>`clear_tool_inputs` | `bool` | 否 | 是否同时清除对应 AI 消息中发起工具调用时的参数。 默认值：`False`。 |
| <span id="exclude_tools"></span>`exclude_tools` | `Sequence[str]` | 否 | 不清理其结果的工具名称。 默认值：`()`。 |
| <span id="placeholder"></span>`placeholder` | `str` | 否 | 替换已清理工具输出的占位文本。 默认值：`DEFAULT_TOOL_PLACEHOLDER`。 |

## 继承关系 {#extends}

- [`ContextEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    trigger: int = 100000,
    clear_at_least: int = 0,
    keep: int = 3,
    clear_tool_inputs: bool = False,
    exclude_tools: Sequence[str] = (),
    placeholder: str = DEFAULT_TOOL_PLACEHOLDER,
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-trigger-0"></span>`trigger`：触发编辑的 token 数阈值。
- <span id="member-clear_at_least-1"></span>`clear_at_least`：清理时希望至少腾出的 token 数。
- <span id="member-keep-2"></span>`keep`：必须保留的最近工具结果数量。
- <span id="member-clear_tool_inputs-3"></span>`clear_tool_inputs`：是否同时清除原始 AI 消息中的工具调用参数。
- <span id="member-exclude_tools-4"></span>`exclude_tools`：不参与清理的工具名称序列。
- <span id="member-placeholder-5"></span>`placeholder`：工具输出清除后显示的占位文本。

## 方法 {#methods}

- <span id="member-apply-0"></span>[`apply()`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit/apply)：应用清理策略，就地更新消息列表。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
