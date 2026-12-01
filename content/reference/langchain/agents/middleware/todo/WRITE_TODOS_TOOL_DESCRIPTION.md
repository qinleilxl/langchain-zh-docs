---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/WRITE_TODOS_TOOL_DESCRIPTION"
title: "WRITE_TODOS_TOOL_DESCRIPTION"
qualifiedName: "langchain.agents.middleware.todo.WRITE_TODOS_TOOL_DESCRIPTION"
descriptionZh: "`write_todos` 工具的默认说明，描述使用场合、任务状态和更新方式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L52"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`write_todos` 工具的默认说明，描述使用场合、任务状态和更新方式。

## 签名 {#signature}

```python
WRITE_TODOS_TOOL_DESCRIPTION = """Use this tool to create and manage a structured task list for your current work session. This helps you track progress and organize complex tasks.

Only use this tool if you think it will be helpful in staying organized. If the user's request is trivial and takes less than 3 steps, it is better to NOT use this tool and just do the task directly.

## When to Use This Tool

Use this tool in these scenarios:

1. Complex multi-step tasks - When a task requires 3 or more distinct steps or actions
2. Non-trivial and complex tasks - Tasks that require careful planning or multiple operations
3. User explicitly requests todo list - When the user directly asks you to use the todo list
4. User provides multiple tasks - When users provide a list of things to be done (numbered or comma-separated)
5. The plan may need future revisions or updates based on results from the first few steps

## How to Use This Tool

1. When you start working on a task - Mark it as in_progress BEFORE beginning work.
2. After completing a task - Mark it as completed and add any new follow-up tasks discovered during implementation.
3. You can also update future tasks, such as deleting them if they are no longer necessary, or adding new tasks that are necessary. Don't change previously completed tasks.
4. You can make several updates to the todo list at once. For example, when you complete a task, you can mark the next task you need to start as in_progress.

## When NOT to Use This Tool

It is important to skip using this tool when:
1. There is only a single, straightforward task
2. The task is trivial and tracking it provides no benefit
3. The task can be completed in less than 3 trivial steps
4. The task is purely conversational or informational

## Task States and Management

1. **Task States**: Use these states to track progress:
    - pending: Task not yet started
    - in_progress: Currently working on (you can have multiple tasks in_progress at a time if they are not related to each other and can be run in parallel)
    - completed: Task finished successfully

2. **Task Management**:
    - Update task status in real-time as you work
    - Mark tasks complete IMMEDIATELY after finishing (don't batch completions)
    - Complete current tasks before starting new ones
    - Remove tasks that are no longer relevant from the list entirely
    - IMPORTANT: When you write this todo list, you should mark your first task (or tasks) as in_progress immediately!.
    - IMPORTANT: Unless all tasks are completed, you should always have at least one task in_progress.

3. **Task Completion Requirements**:
    - ONLY mark a task as completed when you have FULLY accomplished it
    - If you encounter errors, blockers, or cannot finish, keep the task as in_progress
    - When blocked, create a new task describing what needs to be resolved
    - Never mark a task as completed if:
        - There are unresolved issues or errors
        - Work is partial or incomplete
        - You encountered blockers that prevent completion
        - You couldn't find necessary resources or dependencies
        - Quality standards haven't been met

4. **Task Breakdown**:
    - Create specific, actionable items
    - Break complex tasks into smaller, manageable steps
    - Use clear, descriptive task names

Being proactive with task management ensures you complete all requirements successfully
Remember: If you only need to make a few tool calls to complete a task, and it is clear what you need to do, it is better to just do the task directly and NOT call this tool at all.

## When You Finish

`write_todos` tracks your work; it does not deliver the answer. Whatever the user asked for — computations, summaries, comparisons, data — must appear as text content in a message after your final `write_todos` call. Marking the last todo complete is not itself an answer to the user."""  # noqa: E501
```

## 工具说明中文释义 {#prompt-translation}

用 `write_todos` 可以为当前工作会话创建和维护结构化的任务清单，整理复杂任务并跟踪进度。只有在清单能帮助组织工作时才使用它。若请求简单，动手不到三步即可完成，通常直接做更好。

### 何时使用

1. 任务包含三个或更多不同的步骤或操作。
2. 问题不简单，需要仔细规划或完成多项操作。
3. 用户明确要求使用待办清单。
4. 用户列出了多项要完成的工作。
5. 预计需要根据前几步的结果修改或更新计划。

### 如何使用

1. 开始处理前，把相应事项标为 `in_progress`。
2. 完成后，把该事项标为 `completed`，并把执行过程中发现的后续工作加入清单。
3. 可更新尚未开始的事项，删去已不需要的工作，也可加入新发现的工作。不要修改已经完成的事项。
4. 一次调用可以合并多项清单变更。例如，标记当前事项已完成的同时，把接下来要做的事项标为 `in_progress`。

### 何时不用

- 只有一项明确、简单的任务。
- 维护进度对这项简单工作没有帮助。
- 整项工作不到三个简单步骤。
- 请求只需正常对话或提供信息。

### 状态和进度

- `pending`：尚未开始。
- `in_progress`：正在进行。如果多项工作彼此独立、可以并行开展，可以有多项同时处于此状态。
- `completed`：已成功完成。

随工作进度更新状态，每结束一项就立即标记完成。先完成当前事项，再开始新的工作。不再相关的事项可以从清单中移除。初次写入清单时，把要先处理的事项立即标为 `in_progress`；只要清单里还有未完成的工作，至少应有一项正在进行。

仅在任务全部完成后才能将其标为 `completed`。遇到错误、阻碍，或尚未收尾时，保留 `in_progress`，并为需要解决的问题新增事项。只完成了一部分、仍有未解决的问题、未能拿到必要的资料或依赖，或尚未达到质量要求，都不算完成。

把复杂任务拆成小而明确的行动，并使用能说明具体工作的名称。主动维护进度有助于落实所有要求。如果只需做几次工具调用，而且已经清楚要做什么，直接完成即可。

### 最后交付

这个工具负责记录工作进度。用户要的计算、摘要、对比、数据或其他成果，仍要写在最后一次调用 `write_todos` 之后的回复里。
