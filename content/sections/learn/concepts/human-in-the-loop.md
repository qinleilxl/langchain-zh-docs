---
title: Human-in-the-loop overview
titleZh: 人在回路概览
source: https://docs.langchain.com/oss/python/concepts/human-in-the-loop
status: translated
descriptionZh: 了解怎样暂停工具调用等待人工审核，以及逐调用中断与批量中断的区别。
---

# 人在回路概览

人在回路（HITL）让智能体在工具调用执行前暂停，等待人工审核。审核者可以批准调用、编辑参数、拒绝并提供反馈，或者用一条人工回复替代工具结果。它适用于难以撤销或需要批准的操作，例如删除记录、发送邮件或写入文件。

在 [LangChain](/oss/python/langchain/human-in-the-loop) 中使用 [`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware) 添加审核，也可以用 [Deep Agents](/oss/python/deepagents/human-in-the-loop) 的 `interrupt_on` 参数。中间件有两种暂停模式：

- **逐调用**：每个需要审核的工具调用各暂停一次。
- **批量**：每个模型轮次暂停一次，涵盖该轮次的所有工具调用。目前默认使用批量模式。

> [!NOTE]
>
> 逐调用模式需要 `langchain>=1.4.6`。Deep Agents 使用批量模式。

## 从暂停到恢复：审核流程 {#follow-an-approval-from-pause-to-resume}

两种模式都采用同一流程：

1. 模型请求一次或多次工具调用。
2. 中间件根据 `interrupt_on` 策略检查每次调用。需要审核的调用会通过[中断](https://reference.langchain.com/python/langgraph/types/interrupt)暂停智能体。
3. [检查点存储器](/oss/python/langgraph/persistence)保存智能体状态，运行可停止并稍后继续，甚至可以在不同进程中恢复。
4. 应用将待审核调用展示给审核者，并为每次调用收集一项决定。
5. 使用 `Command(resume=...)` 恢复智能体。中间件应用各项决定，智能体继续运行。

审核决定有四种：

| 决定类型 | 说明 | 示例 |
| --- | --- | --- |
| ✅ `approve` | 使用智能体提出的原始参数执行工具。 | 按原样发送邮件草稿。 |
| ✏️ `edit` | 修改工具参数后再执行。 | 发送邮件前更改收件人。 |
| ❌ `reject` | 跳过调用，并把拒绝反馈返回给智能体。 | 阻止删除文件并说明原因。 |
| 💬 `respond` | 跳过执行，直接将人工回复作为模拟的工具结果。适用于「询问用户」一类工具。 | 直接回答 `"ask_user"` 发出的提问。 |

本页的示例智能体有三个工具。`write_file` 接受所有决定类型；`execute_sql` 只接受 `approve` 和 `reject`；`read_data` 无需审核。模型在同一轮调用了这三个工具。

## 分别审核每次工具调用 {#review-each-tool-call-separately}

在逐调用模式下，每个需要审核的工具调用都会在开始时单独暂停：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant App as Your app
    participant Agent
    participant Tools

    App->>Agent: invoke(user message)
    Agent->>Tools: write_file, execute_sql, read_data
    Tools-->>Agent: read_data result (not gated, runs right away)
    Tools-->>App: interrupt for write_file
    Tools-->>App: interrupt for execute_sql
    App->>Agent: resume {write_file ID: approve, execute_sql ID: reject}
    Note over Agent: Each answer is checked against its response_schema before it is saved
    Agent->>Tools: run write_file
    Agent-->>App: final result
```

无须审核的 `read_data` 立即执行。应用收到两个中断，以各自的 ID 返回决定；智能体验证回答后执行已批准的调用。

每个中断值描述一次调用，包含 `type: "tool_approval"`。`execute_sql` 的中断如下：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    "type": "tool_approval",
    "tool_call_id": "call_sql",
    "name": "execute_sql",
    "args": {"query": "DELETE FROM orders WHERE created_at < '2025-01-01'"},
    "description": "Tool execution requires approval\n\nTool: execute_sql\nArgs: {'query': \"DELETE FROM orders WHERE created_at < '2025-01-01'\"}",
}
```

每个中断都附带 [`response_schema`](/oss/python/langgraph/interrupts#define-an-interrupt-response-schema)，即此调用接受的回答的 JSON Schema。对 `execute_sql`，可用的类型是 `approve` 和 `reject`；对 `write_file`，还可用 `respond` 和 `edit`。`edit` 分支包括 `write_file` 自身的参数模式。客户端可根据模式生成表单，不必硬编码决定类型。[LangChain 指南](/oss/python/langchain/human-in-the-loop#read-the-response-schema)列出了各类型的模式。

为每个中断提供一个决定，以中断 ID 为键：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Command(resume={
    write_file_interrupt.id: {"type": "approve"},
    execute_sql_interrupt.id: {"type": "reject", "message": "Archive the rows before deleting them."},
})
```

LangGraph 会在保存前拒绝无效回答，审核者可以修正并重新提交。尚未回答的中断会保持待处理，审核者可逐个处理。

## 一次审核整个轮次 {#review-a-whole-turn-at-once}

批量模式在模型回复后、任何工具运行之前只暂停一次。即使 `read_data` 本身不需要审核，也会等待这次审核。单个中断将需要审核的调用列在 `action_requests`，并在单独的 `review_configs` 中列出每次调用允许的决定：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    "action_requests": [
        {"name": "write_file", "args": {"path": "orders_archive.csv", "content": "id,total\n1,20\n"}, "description": "..."},
        {"name": "execute_sql", "args": {"query": "DELETE FROM orders WHERE created_at < '2025-01-01'"}, "description": "..."},
    ],
    "review_configs": [
        {"action_name": "write_file", "allowed_decisions": ["approve", "edit", "reject", "respond"]},
        {"action_name": "execute_sql", "allowed_decisions": ["approve", "reject"]},
    ],
}
```

返回一个决定列表，顺序与 `action_requests` 一致：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Command(resume={"decisions": [
    {"type": "approve"},
    {"type": "reject", "message": "Archive the rows before deleting them."},
]})
```

这种中断不包含 `response_schema`。只有在 LangGraph 已保存回答后，中间件才会在应用各项决定时检查它们。

## 对比批量模式的问题 {#compare-batched-mode-problems}

批量模式按位置把回答匹配到调用，并在保存后才检查回答。下表列出示例智能体在批量模式下可能遇到的问题，以及逐调用模式如何避免：

| 批量模式 | 会发生什么 | 逐调用模式 |
| --- | --- | --- |
| 按位置匹配决定和调用 | 审核者本想批准 `write_file`、拒绝 `execute_sql`，却发送了 `[reject, approve]`，导致 `DELETE` 被执行。 | 每项决定按调用所属的中断 ID 匹配。 |
| 允许的决定放在 `review_configs` 中 | 客户端按位置配对两个列表，并为不同决定类型硬编码按钮。 | 每个中断的 `response_schema` 列出允许的决定和可编辑参数。 |
| 先保存回答，再进行验证 | 对两次调用只作出一项决定，会触发 `ValueError: Number of human decisions (1) does not match number of hanging tool calls (2).`。即使提交修正后的回答，也会遇到同一错误，线程无法继续。 | 先验证回答。审核者可以修正后重新提交。 |
| 不验证编辑后的参数 | 编辑 `write_file` 时省略 `content` 仍会运行工具，模型随后收到来自一个并非自己提出的调用的错误。 | 编辑请求被拒绝，错误为 `edit.edited_action.args.content Field required`。 |

## 选择中断模式 {#choose-an-interrupt-mode}

|  | 逐调用 | 批量（默认） |
| --- | --- | --- |
| **何时暂停** | 每项需要审核的工具调用开始时 | 模型回复后，任何工具运行之前 |
| **每轮中断次数** | 每项需要审核的调用各一次 | 整轮一次 |
| **本轮无需审核的调用** | 立即运行 | 等待审核 |
| **回答格式** | 每个中断一个决定，以中断 ID 为键 | 一个决定列表，按位置匹配 |
| **适用场景** | 新智能体、每次调用一张审批卡片或一条消息、由模式生成表单 | 已经读取 `action_requests` 的审批界面 |

新智能体建议使用逐调用模式。LangChain 计划在下一个主要版本将其设为默认值。

如果审批界面仍读取批量格式，例如采用 [`useStream` 审批模式](/oss/python/langchain/frontend/human-in-the-loop)构建的界面，请继续使用批量模式。

逐调用模式还会改变中间件顺序的影响，以及提交多项回答时的恢复行为。切换前请阅读[逐调用审核的中间件顺序](/oss/python/langchain/human-in-the-loop#order-middleware-for-per-call-review)和[按 ID 恢复每次调用](/oss/python/langchain/human-in-the-loop#resume-each-call-by-id)。

## 另请参阅 {#see-also}

- [LangChain 中的人在回路](/oss/python/langchain/human-in-the-loop)：配置中间件并回应各类审核决定。
- [Deep Agents 中的人在回路](/oss/python/deepagents/human-in-the-loop)：审核深度智能体及其子智能体的工具调用。
- [定义中断响应模式](/oss/python/langgraph/interrupts#define-an-interrupt-response-schema)：了解 LangGraph 如何验证恢复值。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/concepts/human-in-the-loop.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
