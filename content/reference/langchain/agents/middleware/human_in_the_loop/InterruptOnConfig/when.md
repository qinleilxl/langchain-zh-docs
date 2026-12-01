---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig/when"
title: "when"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.InterruptOnConfig.when"
descriptionZh: "可选的判断函数，用于决定某次工具调用是否应该中断。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L358"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的判断函数，用于决定某次工具调用是否应该中断。

接收 `ToolCallRequest`，返回 `True` 时中断，返回 `False` 时自动批准。处理批量人工审查请求时，`after_model` 会先调用此判断函数，再把工具调用加入待审查请求。

构造请求时将 `tool` 设为 `None`，并创建新的 `ToolRuntime`。`ToolRuntime` 从节点级 `Runtime` 复制 `context`、`store`、`stream_writer`、`execution_info` 和 `server_info`，并使用当前工具调用填充 `tool_call_id`。未提供 `tools` 参数，因此使用默认的空列表。

在 `per_call` 模式下，判断函数在 `wrap_tool_call` 中运行，接收实际的 `ToolCallRequest`，其中已设置 `tool` 和该工具的 `ToolRuntime`。

两种模式下，运行恢复时都会重新调用判断函数，因此同一次工具调用必须得到相同结果。若恢复时返回 `False`，系统会跳过审查者的回答并运行工具，即使审查者此前选择了拒绝。在 `batched` 模式下，如果只有部分待审查调用的判断发生变化，决定就无法与调用一一对应，恢复时会抛出 `ValueError`。

## 签名 {#signature}

```python
when: NotRequired[Callable[[ToolCallRequest], bool]]
```

## 说明 {#description}

**示例**

```python
# Only interrupt delete_file calls targeting /etc
config = InterruptOnConfig(
    allowed_decisions=["approve", "reject"],
    when=lambda req: req.tool_call["args"].get("path", "").startswith("/etc"),
)
```
