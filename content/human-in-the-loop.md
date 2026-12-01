---
title: Human-in-the-loop
titleZh: 人在回路
descriptionZh: 暂停工具调用以便人工审核，再按审核决定恢复执行。
status: translated
source: https://docs.langchain.com/oss/python/langchain/human-in-the-loop
---

# 人在回路

人在回路（Human-in-the-Loop，HITL）[中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#human-in-the-loop)让人可以审核智能体的工具调用。
当模型提出可能需要审核的操作，例如写入文件或执行 SQL，中间件可以暂停执行，等待审核决定。

中间件按可配置策略检查每次工具调用。需要人工介入时，它会发出[中断](https://reference.langchain.com/python/langgraph/types/interrupt)，暂停执行。LangGraph 的[持久化层](https://docs.langchain.com/oss/python/langgraph/persistence.md)会保存图状态，让执行能安全暂停并在之后恢复。

接下来由人决定如何处理：按原样批准（`approve`）、修改后执行（`edit`）、拒绝并提供反馈（`reject`），或对“询问用户”一类的工具直接回复（`respond`）。

## 中断的决定类型 {#interrupt-decision-types}

[中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#human-in-the-loop)提供四种内置的中断处理方式：

| 决定类型 | 说明 | 适用示例 |
| - | - | - |
| ✅ `approve` | 按智能体提出的原始参数执行工具 | 原样发送电子邮件草稿 |
| ✏️ `edit` | 修改工具参数后再执行 | 发送邮件前修改收件人 |
| ❌ `reject` | 跳过此次工具调用，并将拒绝反馈交给智能体 | 拒绝删除文件并说明原因 |
| 💬 `respond` | 对“询问用户”类工具不执行调用，而是直接把人工答复包装成工具结果 | 直接回答 `"ask_user"` 的提问 |

每个工具支持哪些决定类型，由 `interrupt_on` 中配置的策略决定。

多个工具调用同时暂停时，每项操作都需要单独给出决定。

在默认的批处理模式下，按中断请求中操作的出现顺序给出决定。[逐调用模式](#pause-once-per-tool-call)则为每个工具调用单独发出中断，每个中断接受一项决定。

审核者拒绝操作时使用 `reject`。仅在审核者代替工具回答时使用 `respond`，例如回答 `ask_user` 的问题。不要用 `respond` 拒绝会产生外部影响的工具调用，因为它的消息会被视为成功的工具结果。

收到 `reject` 或 `respond` 决策时，工具不会执行，由中间件自行创建工具消息。中间件使用[通知元数据](/docs/messages/#notifications)标记这条消息：`source` 为 `hitl_interrupt_decision`，`data` 包含 `decision`。`approve` 或 `edit` 后实际执行工具产生的输出不会加上这项标记。

在前端用 `get_notification_metadata` 读取元数据，就能区分这类消息和实际执行工具产生的输出。

> [!NOTE]
>
> 标记这类工具消息需要 `langchain>=1.5.2`。

> [!TIP]
>
> **编辑**工具参数时宜谨慎。大幅修改原始参数，可能使模型重新评估做法，进而重复执行工具或采取意料之外的操作。

## 配置中断 {#configuring-interrupts}

要使用 HITL，创建智能体时请将[中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#human-in-the-loop)添加到智能体的 `middleware` 列表。

配置中需要将工具操作映射到允许的决定类型。当工具调用匹配映射中的操作时，中间件便会中断执行。

此示例使用默认的批处理模式。若要为每次工具调用分别暂停，参阅[设置中断模式](#set-the-interrupt-mode)。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware # [!code highlight]
from langgraph.checkpoint.memory import InMemorySaver # [!code highlight]


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware( # [!code highlight]
            interrupt_on={
                "write_file": True,  # All decisions (approve, edit, reject, respond) allowed
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},  # No editing allowed
                "read_data": False, # Safe operation, no approval needed
            },
            # Prefix for interrupt messages - combined with tool name and args to form the full message
            # e.g., "Tool execution pending approval: execute_sql with query='DELETE FROM...'"
            # Individual tools can override this by specifying a "description" in their interrupt config
            description_prefix="Tool execution pending approval",
        ),
    ],
    # Human-in-the-loop requires checkpointing to handle interrupts.
    # In production, use a persistent checkpointer like AsyncPostgresSaver or MongoDBSaver.
    checkpointer=InMemorySaver(),  # [!code highlight]
)
```

> [!NOTE]
>
> 必须配置检查点保存器，使图状态在中断前后得以保留。
> 生产环境请使用 [`AsyncPostgresSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.postgres.aio.AsyncPostgresSaver) 或 [`MongoDBSaver`](https://pypi.org/project/langgraph-checkpoint-mongodb/) 等持久化检查点保存器。测试或制作原型时可使用 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver)。
>
> 调用智能体时，传入包含**线程 ID** 的 `config`，把此次执行与相应的对话线程关联起来。
> 详见 [LangGraph 中断文档](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

### 配置选项

**`interrupt_on`** `dict`（必填）

将工具名映射到审批配置。值可以是 `True`（用默认配置中断）、`False`（自动批准）或 `InterruptOnConfig` 对象。

**`description_prefix`** `string`（默认值：`Tool execution requires approval`）

操作请求描述的前缀。

**`interrupt_mode`** `string`（默认值：`batched`）

决定智能体如何暂停以等待审核。`"batched"` 每轮模型调用发出一次中断，接收有序的决定列表；`"per_call"` 对每个须审核的调用发出一次中断，按中断 ID 接收决定。`"per_call"` 需要 `langchain>=1.4.6`。参阅[设置中断模式](#set-the-interrupt-mode)。

**`edit_notice`** `string | None`

审核者通过 `edit` 替换工具调用后，添加在工具结果之前的说明，让模型知道调用已被修改。默认说明指出工具调用由人工审核者替换。传入 `None` 则不添加说明。

**`InterruptOnConfig` 选项：**

**`allowed_decisions`** `list[string]`

允许的决定列表，可包含 `'approve'`、`'edit'`、`'reject'` 或 `'respond'`。

**`description`** `string | callable`

用于自定义描述的静态字符串或可调用函数。

**`when`** `callable`

可选的判断函数，接收 [`ToolCallRequest`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolCallRequest)。返回 `True` 时中断，返回 `False` 时自动批准。可据此按工具参数决定是否中断。需要 `langchain>=1.3.3`。

## 条件中断 {#conditional-interrupts}

默认情况下，`interrupt_on` 中列出的每次工具调用都会暂停等待审核。如需只暂停某些调用，可在工具的 `InterruptOnConfig` 中添加 `when` 判断函数。它接收 `ToolCallRequest`，返回 `True` 时中断、返回 `False` 时自动批准，因此可以根据工具参数决定是否审核。

> [!NOTE]
>
> 条件中断需要 `langchain>=1.3.3`。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware, ToolCallRequest
from langgraph.checkpoint.memory import InMemorySaver


def writes_outside_workspace(request: ToolCallRequest) -> bool:
    """Pause writes to paths outside the workspace directory."""
    path = request.tool_call["args"].get("path", "")
    return not path.startswith("/workspace/")


def is_write_query(request: ToolCallRequest) -> bool:
    """Pause SQL that isn't a read-only SELECT."""
    query = request.tool_call["args"].get("query", "")
    return not query.lstrip().upper().startswith("SELECT")


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": {
                    "allowed_decisions": ["approve", "edit", "reject"],
                    "when": writes_outside_workspace,
                },
                "execute_sql": {
                    "allowed_decisions": ["approve", "reject"],
                    "when": is_write_query,
                },
            },
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

当 `when` 返回 `False` 时，调用不经中断直接执行。返回 `True` 或省略 `when` 时，调用照常暂停。判定为 `False` 的调用从不暂停，因此审核者只会看到真正需要决定的操作。

智能体恢复时会再次运行判断函数，因此同一个调用必须得到同样的判断结果。若恢复时返回 `False`，工具会直接运行，审核者的决定会被忽略，即使决定是 `reject`。批处理模式下，若只有部分调用的判断结果改变，中间件会抛出 `ValueError`。

## 设置中断模式 {#set-the-interrupt-mode}

通过 `interrupt_mode` 为中间件选择以下任一种暂停模式：

* **`"per_call"`**：每个需要审核的工具调用在开始时单独发出中断。每个中断包含用于描述允许答复的 [`response_schema`](https://docs.langchain.com/oss/python/langgraph/interrupts#define-an-interrupt-response-schema)；按中断 ID 提交一项决定。
* **`"batched"`**（默认）：每轮模型调用只发出一次中断，其中列出所有需要审核的调用。需按相同顺序提交一组决定。

新智能体建议使用逐调用模式。LangChain 计划下个主要版本将其设为默认模式。两种模式的对比及逐调用模式解决的问题，参阅[人在回路概述](https://docs.langchain.com/oss/python/concepts/human-in-the-loop.md)。

## 每次工具调用单独暂停 {#pause-once-per-tool-call}

> [!NOTE]
>
> 逐调用中断需要 `langchain>=1.4.6`。

设置 `interrupt_mode="per_call"`，即可逐次审核工具调用。以下智能体要求审核 `write_file` 和 `execute_sql`，但 `read_data` 可以无需审核直接运行：

```python Google
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python OpenAI
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python Anthropic
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python OpenRouter
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python Fireworks
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python Baseten
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

```python Ollama
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import InMemorySaver


@tool
def write_file(path: str, content: str) -> str:
    """Write content to a file."""
    return f"Wrote {len(content)} characters to {path}"


@tool
def execute_sql(query: str) -> str:
    """Run a SQL query."""
    return "Deleted 42 rows"


@tool
def read_data(table: str) -> str:
    """Read rows from a table."""
    return f"3 rows from {table}"


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[write_file, execute_sql, read_data],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                "write_file": True,
                "execute_sql": {"allowed_decisions": ["approve", "reject"]},
                "read_data": False,
            },
            interrupt_mode="per_call",  # [!code highlight]
        ),
    ],
    checkpointer=InMemorySaver(),
)
```

### 读取中断 {#read-the-interrupts}

当模型在同一轮调用这三个工具时，`read_data` 会立即运行，另两个需要审核的调用则各自发出一个中断：

```python
config = {"configurable": {"thread_id": "1"}}
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Archive old orders, then delete them."}]},
    config=config,
    version="v2",
)

# One interrupt per gated tool call, in no fixed order
for interrupt in result.interrupts:
    print(interrupt.value)
# > {'type': 'tool_approval', 'tool_call_id': 'call_write', 'name': 'write_file', 'args': {'path': 'orders_archive.csv', 'content': 'id,total\n1,20\n'}, 'description': "Tool execution requires approval\n\nTool: write_file\nArgs: {'path': 'orders_archive.csv', 'content': 'id,total\\n1,20\\n'}"}
# > {'type': 'tool_approval', 'tool_call_id': 'call_sql', 'name': 'execute_sql', 'args': {'query': "DELETE FROM orders WHERE created_at < '2025-01-01'"}, 'description': 'Tool execution requires approval\n\nTool: execute_sql\nArgs: {\'query\': "DELETE FROM orders WHERE created_at < \'2025-01-01\'"}'}
```

每个中断值都有 `type: "tool_approval"`，供客户端与其他中断区分。`tool_call_id`、`name` 和 `args` 字段用于标识待审核的调用。

### 读取响应模式 {#read-the-response-schema}

每个中断还有一个 `response_schema`，即描述可接受答复的 JSON Schema。工具允许的每种决定对应一个分支，按决定的 `type` 匹配。`execute_sql` 的模式有 `approve` 和 `reject` 两个分支，而 `write_file` 有全部四个分支。若工具只允许一种决定，`response_schema` 只包含该决定的模式，不含 `oneOf`。

下方分别展示 `write_file` 的各个分支、符合该分支的答复，以及模型收到的 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)。为便于阅读，示例在原位展开 `$ref` 定义，并省略 `title` 和 `description` 字段。

#### 批准（`approve`）

按原方案执行调用。

```json 模式分支
{"properties": {"type": {"const": "approve", "type": "string"}}, "required": ["type"], "type": "object"}
```

```python 答复
{"type": "approve"}
```

```text 模型收到的内容
Wrote 14 characters to orders_archive.csv
```

#### 编辑（`edit`）

使用新参数执行调用。`edited_action.name` 必须仍为 `write_file`，且 `edited_action.args` 必须符合 `write_file` 的参数模式。工具未声明的参数会被忽略，与模型发送这些参数时一样。

```json 模式分支
{
  "properties": {
    "type": {"const": "edit", "type": "string"},
    "edited_action": {
      "properties": {
        "name": {"const": "write_file", "type": "string"},
        "args": {
          "properties": {
            "path": {"type": "string"},
            "content": {"type": "string"}
          },
          "required": ["path", "content"],
          "type": "object"
        }
      },
      "required": ["name", "args"],
      "type": "object"
    }
  },
  "required": ["type", "edited_action"],
  "type": "object"
}
```

```python 答复
{
    "type": "edit",
    "edited_action": {
        "name": "write_file",
        "args": {"path": "archive/orders_2024.csv", "content": "id,total\n1,20\n"},
    },
}
```

模型先收到审核者已替换该调用的说明，再收到工具执行结果。在中间件中设置 `edit_notice` 可更改说明；传入 `None` 可省略。

```text 模型收到的内容
Note: a human reviewer replaced this tool call before it ran. The call recorded in your message is the one you produced, not the one that executed. This was intentional and authorized. Do not re-issue your original call. Executed instead: write_file with arguments {"path": "archive/orders_2024.csv", "content": "id,total\n1,20\n"}.

Tool response:
Wrote 14 characters to archive/orders_2024.csv
```

#### 拒绝（`reject`）

跳过调用。可通过选填的 `message` 向模型说明理由。

```json 模式分支
{"properties": {"type": {"const": "reject", "type": "string"}, "message": {"type": "string"}}, "required": ["type"], "type": "object"}
```

```python 答复
{"type": "reject", "message": "Write to the archive/ folder instead."}
```

```text 模型收到的内容（错误状态）
User rejected the tool call for `write_file` with reason: Write to the archive/ folder instead.
```

#### 直接回复（`respond`）

跳过调用，用人工答复代替工具结果。必须提供 `message`。模型会将它视为成功的工具结果，因此拒绝调用时请改用 `reject`。

```json 模式分支
{"properties": {"type": {"const": "respond", "type": "string"}, "message": {"type": "string"}}, "required": ["type", "message"], "type": "object"}
```

```python 答复
{"type": "respond", "message": "Saved orders_archive.csv to the shared drive myself."}
```

```text 模型收到的内容
Saved orders_archive.csv to the shared drive myself.
```

### 按 ID 恢复各个调用 {#resume-each-call-by-id}

按中断 ID 为每个中断提交一项决定：

```python
from langgraph.types import Command

decisions = {}
for interrupt in result.interrupts:
    if interrupt.value["name"] == "execute_sql":
        decisions[interrupt.id] = {
            "type": "reject",
            "message": "Archive the rows before deleting them.",
        }
    else:
        decisions[interrupt.id] = {"type": "approve"}

result = agent.invoke(Command(resume=decisions), config=config, version="v2")
```

也可以逐个回答中断。未答复的中断会继续等待，收到答复后才会处理对应的工具调用。

> [!WARNING]
>
> 一次提交多项答复时，如果其中一项无效，其他答复对应的工具可能已经运行，但其中断仍显示待答复。再次回答会重复运行这些工具。批量提交前请按 `response_schema` 验证每项答复，或逐项提交。

### 更正无效答复 {#correct-an-invalid-answer}

LangGraph 会在保存前按中断的 `response_schema` 检查每项答复。无效答复会引发 `ValidationError`，且不会保存，因此可以向同一中断 ID 发送更正后的答复。此示例的编辑决定漏了 `content`：

```python
from pydantic import ValidationError

write_file_interrupt = next(
    interrupt for interrupt in result.interrupts if interrupt.value["name"] == "write_file"
)
edit = {
    "type": "edit",
    "edited_action": {"name": "write_file", "args": {"path": "archive/orders_2024.csv"}},
}

try:
    agent.invoke(Command(resume={write_file_interrupt.id: edit}), config=config, version="v2")
except ValidationError as error:
    for problem in error.errors():
        print(".".join(str(part) for part in problem["loc"]), problem["msg"])
# > edit.edited_action.args.content Field required

# Nothing was saved, so answer the same interrupt again
edit["edited_action"]["args"]["content"] = "id,total\n1,20\n"
result = agent.invoke(
    Command(resume={write_file_interrupt.id: edit}), config=config, version="v2"
)
```

每条错误会指出未通过验证的字段，可将其展示给审核者。如果工具参数使用的是原始 JSON Schema 而不是 Pydantic 模型，`response_schema` 仍会展示参数，但 LangGraph 不会按该模式验证编辑后的参数。

### 逐调用审核的中间件顺序 {#order-middleware-for-per-call-review}

逐调用模式会在工具调用开始时、在工具调用中间件链内进行审核：

* 将 `HumanInTheLoopMiddleware` 放在 [`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)、[`ToolErrorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware) 等重试或错误处理中间件之前，使其包裹它们。否则重试会再次向审核者提问，无效答复也可能被重试，或作为工具错误返回给模型。
* 智能体恢复时，排在 `HumanInTheLoopMiddleware` 前的中间件会重新执行到暂停处，因此这些中间件在调用自身处理器之前，不能产生外部影响。工具只会在收到答复后运行。
* [`when` 判断函数](#conditional-interrupts)在每次调用开始时运行，因此它收到的 [`ToolCallRequest`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolCallRequest) 包含该工具。

## 响应中断 {#responding-to-interrupts}

调用智能体后，它会运行至完成或发出中断。工具调用匹配在 `interrupt_on` 中配置的策略时便会触发中断。使用 `version="v2"` 时，结果为 `GraphOutput`，其 `interrupts` 属性包含需要审核的操作。向审核者展示这些操作，等到给出决定后再恢复执行。

本节及下方的决定类型示例使用默认的批处理模式。关于逐调用模式，参阅[每次工具调用单独暂停](#pause-once-per-tool-call)。

```python
from langgraph.types import Command

# Human-in-the-loop leverages LangGraph's persistence layer.
# You must provide a thread ID to associate the execution with a conversation thread,
# so the conversation can be paused and resumed (as is needed for human review).
config = {"configurable": {"thread_id": "some_id"}} # [!code highlight]
# Run the graph until the interrupt is hit.
result = agent.invoke(
    {
        "messages": [
            {
                "role": "user",
                "content": "Delete old records from the database",
            }
        ]
    },
    config=config, # [!code highlight]
    version="v2", # [!code highlight]
)

# result is a GraphOutput with .value and .interrupts
print(result.interrupts)  # [!code highlight]
# > (
# >    Interrupt(
# >       value={
# >          'action_requests': [
# >             {
# >                'name': 'execute_sql',
# >                'args': {'query': 'DELETE FROM records WHERE created_at < NOW() - INTERVAL \'30 days\';'},
# >                'description': 'Tool execution pending approval\n\nTool: execute_sql\nArgs: {...}'
# >             }
# >          ],
# >          'review_configs': [
# >             {
# >                'action_name': 'execute_sql',
# >                'allowed_decisions': ['approve', 'reject']
# >             }
# >          ]
# >       }
# >    ),
# > )


# Resume with approval decision
agent.invoke(
    Command( # [!code highlight]
        resume={"decisions": [{"type": "approve"}]}  # or "reject" [!code highlight]
    ), # [!code highlight]
    config=config, # Same thread ID to resume the paused conversation
    version="v2",
)
```

### 决定类型 {#decision-types}

#### 批准（`approve`）

使用 `approve` 原样批准工具调用，不做任何修改便执行。

```python
agent.invoke(
    Command(
        # Decisions are provided as a list, one per action under review.
        # The order of decisions must match the order of actions
        # in the interrupt request.
        resume={
            "decisions": [
                {
                    "type": "approve",
                }
            ]
        }
    ),
    config=config,  # Same thread ID to resume the paused conversation
    version="v2",
)
```

#### 编辑（`edit`）

使用 `edit` 在执行前修改工具调用。
提供修改后的操作，其中包括新的工具名称和参数。

```python
agent.invoke(
    Command(
        # Decisions are provided as a list, one per action under review.
        # The order of decisions must match the order of actions
        # in the interrupt request.
        resume={
            "decisions": [
                {
                    "type": "edit",
                    # Edited action with tool name and args
                    "edited_action": {
                        # Tool name to call.
                        # Will usually be the same as the original action.
                        "name": "new_tool_name",
                        # Arguments to pass to the tool.
                        "args": {"key1": "new_value", "key2": "original_value"},
                    }
                }
            ]
        }
    ),
    config=config,  # Same thread ID to resume the paused conversation
    version="v2",
)
```

> [!TIP]
>
> **编辑**工具参数时宜谨慎。大幅修改原始参数，可能使模型重新评估做法，进而重复执行工具或采取意料之外的操作。

#### 拒绝（`reject`）

使用 `reject` 拒绝工具调用并提供反馈，工具不会执行。

```python
agent.invoke(
    Command(
        # Decisions are provided as a list, one per action under review.
        # The order of decisions must match the order of actions
        # in the interrupt request.
        resume={
            "decisions": [
                {
                    "type": "reject",
                    # Optional: explain why the action was rejected
                    # and whether the agent should retry a different approach.
                    "message": "User rejected this action. Do not retry this tool call.",
                }
            ]
        }
    ),
    config=config,  # Same thread ID to resume the paused conversation
    version="v2",
)
```

`message` 会作为反馈添加到对话，说明拒绝原因，并帮助智能体判断下一步。若省略 `message`，中间件会发送默认拒绝消息，告知模型工具没有执行，且除非用户要求，不要重试同样的调用。对会产生外部影响的工具，应明确说明智能体应该放弃操作、询问用户，还是尝试更安全的替代方式。

#### 直接回复（`respond`）

对“询问用户”这类工具，可使用 `respond`，让人工答复成为工具的实际结果。`message` 内容会直接返回，工具本身不会执行。

```python
agent.invoke(
    Command(
        # Decisions are provided as a list, one per action under review.
        # The order of decisions must match the order of actions
        # in the interrupt request.
        resume={
            "decisions": [
                {
                    "type": "respond",
                    # The human's reply, returned directly as the tool result
                    "message": "Blue.",
                }
            ]
        }
    ),
    config=config,  # Same thread ID to resume the paused conversation
    version="v2",
)
```

`message` 会作为成功的 `ToolMessage` 返回给智能体。当工具有意作为人工输入的占位符时，例如用 `ask_user` 请求澄清，应使用 `respond`。不要用 `respond` 拒绝操作，因为它会让模型认为工具已经成功完成。

***

### 多项决定 {#multiple-decisions}

如果有多项操作待审核，请按它们在中断中出现的顺序，为每项操作分别给出决定：

```python
{
    "decisions": [
        {"type": "approve"},
        {
            "type": "edit",
            "edited_action": {
                "name": "tool_name",
                "args": {"param": "new_value"}
            }
        },
        {
            "type": "reject",
            "message": "This action is not allowed"
        }
    ]
}
```

## 人在回路中的流式传输 {#streaming-with-human-in-the-loop}

用 `stream_events()` 在智能体运行和处理中断时实时传输更新。通过 `stream.messages` 流式接收 LLM 的 token，通过 `stream.values` 检查智能体状态快照中是否存在中断。

```python
from langgraph.types import Command

config = {"configurable": {"thread_id": "some_id"}}

# Stream agent progress and LLM tokens until interrupt
stream = agent.stream_events(
    {"messages": [{"role": "user", "content": "Delete old records from the database"}]},
    config=config,
    version="v3",  # [!code highlight]
)
for message in stream.messages:  # [!code highlight]
    for token in message.text:  # [!code highlight]
        print(token, end="", flush=True)

# Check whether the run paused for human input
if stream.interrupted:  # [!code highlight]
    print(f"\n\nInterrupt: {stream.interrupts}")  # [!code highlight]

# Resume with streaming after human decision
stream = agent.stream_events(
    Command(resume={"decisions": [{"type": "approve"}]}),
    config=config,
    version="v3",  # [!code highlight]
)
for message in stream.messages:  # [!code highlight]
    for token in message.text:
        print(token, end="", flush=True)
```

在[逐调用模式](#pause-once-per-tool-call)中，`stream.interrupts` 为每个需要审核的工具调用保留一条中断。恢复时传入以中断 ID 为键的字典：

```python
decisions = {interrupt.id: {"type": "approve"} for interrupt in stream.interrupts}
stream = agent.stream_events(Command(resume=decisions), config=config, version="v3")
for message in stream.messages:
    for token in message.text:
        print(token, end="", flush=True)
```

更多流模式见[流式传输指南](https://docs.langchain.com/oss/python/langchain/streaming.md)。

## 执行生命周期 {#execution-lifecycle}

中间件定义了 `after_model` 钩子，在模型生成响应后、执行任何工具调用前运行：

1. 智能体调用模型生成响应。
2. 中间件检查响应是否包含工具调用。
3. 如果有工具调用需要人工输入，中间件构造包含 `action_requests` 和 `review_configs` 的 [`HITLRequest`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLRequest)，并调用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)。
4. 智能体等待人工决定。
5. 中间件根据 `HITLResponse` 中的决定执行批准或编辑后的调用，为被拒绝的调用构造 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)，把 `respond` 决定中的人工答复直接作为 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 返回，然后继续执行。

在[逐调用模式](#pause-once-per-tool-call)中，`after_model` 钩子不执行任何操作。相反，每个需要审核的调用在开始时分别暂停并发出一次[中断](https://reference.langchain.com/python/langgraph/types/interrupt)，等该调用收到决定后再运行工具。

## 自定义 HITL 逻辑 {#custom-hitl-logic}

针对更特殊的工作流，可以直接用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 原语和[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)抽象构建自定义 HITL 逻辑。

有关如何将中断集成到智能体操作中，参阅上述[执行生命周期](#execution-lifecycle)。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/human-in-the-loop.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
