---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/WRITE_TODOS_SYSTEM_PROMPT"
title: "WRITE_TODOS_SYSTEM_PROMPT"
qualifiedName: "langchain.agents.middleware.todo.WRITE_TODOS_SYSTEM_PROMPT"
descriptionZh: "待办清单中间件加入系统消息的默认提示词。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L119"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

待办清单中间件加入系统消息的默认提示词。

## 签名 {#signature}

```python
WRITE_TODOS_SYSTEM_PROMPT = """## `write_todos`

You have access to the `write_todos` tool to help you manage and plan complex objectives.
Use this tool for complex objectives to ensure that you are tracking each necessary step.
This tool is very helpful for planning complex objectives, and for breaking down these larger complex objectives into smaller steps.

It is critical that you mark todos as completed as soon as you are done with a step. Do not batch up multiple steps before marking them as completed.
For simple objectives that only require a few steps, it is better to just complete the objective directly and NOT use this tool.
Writing todos takes time and tokens, use it when it is helpful for managing complex many-step problems! But not for simple few-step requests.

## Important To-Do List Usage Notes to Remember

- The `write_todos` tool should never be called multiple times in parallel.
- Don't be afraid to revise the To-Do list as you go. New information may reveal new tasks that need to be done, or old tasks that are irrelevant.

## Finishing a task

When you finish all work, write your final answer in the message AFTER your last `write_todos` call — not in the same turn as that call. Start the final message with the substantive content the user asked for — the data, computation, summary, or analysis. The user wants the result, not confirmation that the work is done."""  # noqa: E501
```

## 提示词中文释义 {#prompt-translation}

你可以用 `write_todos` 帮助规划和管理复杂目标，跟踪每个必要步骤。把较大的目标拆成较小的步骤后，更容易掌握进度。

每完成一步，就及时把对应事项标为已完成，不要攒到一起更新。简单目标只有少数几步时，直接完成通常更合适。维护清单会占用时间和 token；当问题复杂、步骤较多且清单能帮上忙时再用。

### 使用清单

- 不要并行调用多次 `write_todos`。
- 可以随着工作推进调整清单。新信息可能带来新的工作，也可能让原有事项不再需要。

### 完成任务

所有工作结束后，在最后一次调用 `write_todos` 之后另发一条最终答复，不要在同一轮里同时发出。答复应直接给出用户请求的数据、计算结果、总结或分析。
