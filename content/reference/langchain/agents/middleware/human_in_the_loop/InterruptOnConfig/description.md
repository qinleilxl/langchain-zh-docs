---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/description"
title: "description"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.InterruptOnConfig.description"
descriptionZh: "请求人工输入时附带的说明。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L316"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

请求人工输入时附带的说明。

可采用以下任一形式：

- 用于描述审批请求的固定字符串。
- 根据智能体状态、运行时和工具调用信息动态生成说明的可调用对象。

## 签名 {#signature}

```python
description: NotRequired[str | _DescriptionFactory]
```

## 说明 {#description}

**示例**

```python
# Static string description
config = InterruptOnConfig(
    allowed_decisions=["approve", "reject"],
    description="Please review this tool execution"
)

# Dynamic callable description
def format_tool_description(
    tool_call: ToolCall,
    state: AgentState,
    runtime: Runtime[ContextT]
) -> str:
    import json
    return (
        f"Tool: {tool_call['name']}\n"
        f"Arguments:\n{json.dumps(tool_call['args'], indent=2)}"
    )

config = InterruptOnConfig(
    allowed_decisions=["approve", "edit", "reject"],
    description=format_tool_description
)
```
