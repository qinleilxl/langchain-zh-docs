---
source: https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLRequest
title: HITLRequest
kind: class
descriptionZh: 批量人工审核中断的数据结构，包含待审核的工具动作及其审核规则。
qualifiedName: langchain.agents.middleware.human_in_the_loop.HITLRequest
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L107
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
class HITLRequest(TypedDict):
    action_requests: list[ActionRequest]
    review_configs: list[ReviewConfig]
```

该字典是 [`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware) 在 `"batched"` 模式下产生的中断值。处理审核结果时，按 `action_requests` 的原顺序提供各项决定。

## 构造 {#member-__init__-0}

两个键均为必需。一般从中断的 `value` 读取，不必自行构造。

## 字段 {#attributes}

### `action_requests` {#member-action_requests-0}

类型为 [`list[ActionRequest]`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest)。每一项都有工具名与调用参数，并可包含描述。

### `review_configs` {#member-review_configs-1}

类型为 [`list[ReviewConfig]`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig)。记录动作名称和允许的决定，可供审核界面据此展示选项。
