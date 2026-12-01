---
source: https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState
title: StreamState
kind: class
descriptionZh: 遍历智能体输出流时逐步累积的可变状态。
qualifiedName: deepagents_code.client.non_interactive.StreamState
version: 0.2.8
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/deepagents_code/client/non_interactive.py#L397
licenseSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/LICENSE
status: translated
---

遍历智能体输出流时逐步累积的可变状态。

## 签名 {#signature}

```python
StreamState(
    self,
    thread_id: str = '',
    quiet: bool = False,
    stream: bool = True,
    show_reasoning: bool = False,
    reasoning_active: bool = False,
    text_line_open: bool = False,
    full_response: list[str] = list(),
    tool_call_buffers: dict[ToolCallBufferKey, ToolCallBuffer] = dict(),
    in_flight_tool_calls: dict[str, InFlightToolCall] = dict(),
    displayed_tool_call_ids: set[str] = set(),
    emitted_tool_use_ids: set[str] = set(),
    pending_interrupts: dict[str, HITLRequest] = dict(),
    hitl_response: dict[str, dict[str, list[dict[str, str]]]] = dict(),
    pending_hook_interrupts: dict[str, object] = dict(),
    hook_response: dict[str, Any] = dict(),
    skill_trust_response: dict[str, dict[str, bool]] = dict(),
    hooks: HooksManager = _inert_hooks(),
    transcript: TranscriptRecorder | None = None,
    active_model: str | None = None,
    summarization_observed: bool = False,
    completed_compaction_ids: set[str] = set(),
    session_end_fired: bool = False,
    interrupt_occurred: bool = False,
    stats: SessionStats = SessionStats(),
    recorded_usage_requests: dict[UsageLedgerKey, RecordedRequest] = dict(),
    spinner: _ConsoleSpinner | None = None,
    show_rubric_iterations: bool = False,
    active_attempts: dict[tuple[str, ...], _AttemptLifecycleScope] = dict(),
    attempt_buffer_offsets: dict[tuple[tuple[str, ...], str, int], int] = dict(),
    pending_tool_status_lines: list[str] = list(),
    settled_attempts: set[tuple[tuple[str, ...], str, int]] = set(),
    transcript_agent_ids: dict[tuple[str, ...], str] = dict(),
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    thread_id: str = '',
    quiet: bool = False,
    stream: bool = True,
    show_reasoning: bool = False,
    reasoning_active: bool = False,
    text_line_open: bool = False,
    full_response: list[str] = list(),
    tool_call_buffers: dict[ToolCallBufferKey, ToolCallBuffer] = dict(),
    in_flight_tool_calls: dict[str, InFlightToolCall] = dict(),
    displayed_tool_call_ids: set[str] = set(),
    emitted_tool_use_ids: set[str] = set(),
    pending_interrupts: dict[str, HITLRequest] = dict(),
    hitl_response: dict[str, dict[str, list[dict[str, str]]]] = dict(),
    pending_hook_interrupts: dict[str, object] = dict(),
    hook_response: dict[str, Any] = dict(),
    skill_trust_response: dict[str, dict[str, bool]] = dict(),
    hooks: HooksManager = _inert_hooks(),
    transcript: TranscriptRecorder | None = None,
    active_model: str | None = None,
    summarization_observed: bool = False,
    completed_compaction_ids: set[str] = set(),
    session_end_fired: bool = False,
    interrupt_occurred: bool = False,
    stats: SessionStats = SessionStats(),
    recorded_usage_requests: dict[UsageLedgerKey, RecordedRequest] = dict(),
    spinner: _ConsoleSpinner | None = None,
    show_rubric_iterations: bool = False,
    active_attempts: dict[tuple[str, ...], _AttemptLifecycleScope] = dict(),
    attempt_buffer_offsets: dict[tuple[tuple[str, ...], str, int], int] = dict(),
    pending_tool_status_lines: list[str] = list(),
    settled_attempts: set[tuple[tuple[str, ...], str, int]] = set(),
    transcript_agent_ids: dict[tuple[str, ...], str] = dict(),
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `thread_id` | `str` |
| `quiet` | `bool` |
| `stream` | `bool` |
| `show_reasoning` | `bool` |
| `reasoning_active` | `bool` |
| `text_line_open` | `bool` |
| `full_response` | `list[str]` |
| `tool_call_buffers` | `dict[ToolCallBufferKey, ToolCallBuffer]` |
| `in_flight_tool_calls` | `dict[str, InFlightToolCall]` |
| `displayed_tool_call_ids` | `set[str]` |
| `emitted_tool_use_ids` | `set[str]` |
| `pending_interrupts` | `dict[str, HITLRequest]` |
| `hitl_response` | `dict[str, dict[str, list[dict[str, str]]]]` |
| `pending_hook_interrupts` | `dict[str, object]` |
| `hook_response` | `dict[str, Any]` |
| `skill_trust_response` | `dict[str, dict[str, bool]]` |
| `hooks` | `HooksManager` |
| `transcript` | `TranscriptRecorder \| None` |
| `active_model` | `str \| None` |
| `summarization_observed` | `bool` |
| `completed_compaction_ids` | `set[str]` |
| `session_end_fired` | `bool` |
| `interrupt_occurred` | `bool` |
| `stats` | `SessionStats` |
| `recorded_usage_requests` | `dict[UsageLedgerKey, RecordedRequest]` |
| `spinner` | `_ConsoleSpinner \| None` |
| `show_rubric_iterations` | `bool` |
| `active_attempts` | `dict[tuple[str, ...], _AttemptLifecycleScope]` |
| `attempt_buffer_offsets` | `dict[tuple[tuple[str, ...], str, int], int]` |
| `pending_tool_status_lines` | `list[str]` |
| `settled_attempts` | `set[tuple[tuple[str, ...], str, int]]` |
| `transcript_agent_ids` | `dict[tuple[str, ...], str]` |

## 字段与属性 {#properties}

- <span id="member-thread_id-0"></span>[`thread_id`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/thread_id)（`str`）：本状态接收其流式用量数据的线程 ID。
- <span id="member-quiet-1"></span>[`quiet`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/quiet)（`bool`）：为 `True` 时，不向标准输出写入流式诊断信息，包括工具调用、文件操作通知以及工具调用前用于分隔的换行。标准输出只包含智能体的响应正文。
- <span id="member-stream-2"></span>[`stream`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/stream)（`bool`）：为 `True`（默认）时，文本片段一到达就写入标准输出。为 `False` 时，先将文本存入 `full_response`，在智能体运行结束后一次性输出。
- <span id="member-show_reasoning-3"></span>[`show_reasoning`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/show_reasoning)（`bool`）：是否把模型提供方提供的推理内容写入标准错误。这项配置在运行中不变；即使 `stream` 为 `False`，推理内容也会即时输出，从不累积到 `full_response`。
- <span id="member-reasoning_active-4"></span>[`reasoning_active`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/reasoning_active)（`bool`）：这段连续的推理是否已经写出 `Reasoning:` 标题。`_end_reasoning` 会在下一个文本块、工具调用或轮次边界清除该状态，因此每段连续的推理块只输出一个标题。
- <span id="member-text_line_open-5"></span>[`text_line_open`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/text_line_open)（`bool`）：流式响应文本在标准输出中是否留有尚未换行的一行。
- <span id="member-full_response-6"></span>[`full_response`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/full_response)（`list[str]`）：从 AI 消息流中累积的文本片段。
- <span id="member-tool_call_buffers-7"></span>[`tool_call_buffers`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/tool_call_buffers)（`dict[ToolCallBufferKey, ToolCallBuffer]`）：将工具调用的索引或 ID 映射到正在写入的缓冲记录，其中包含名称、ID、已累积的参数片段以及是否已显示的标记。
- <span id="member-in_flight_tool_calls-8"></span>[`in_flight_tool_calls`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/in_flight_tool_calls)（`dict[str, InFlightToolCall]`）：以已触发 `tool.use` 的调用 ID 为键，保存调用名和解析后的参数，以便关联对应的 `tool.result`。收到结果时移除此项。如果流中止，`_dispatch_orphaned_tool_result_hooks` 会结束尚在表中的调用。每个 ID 只对应一条记录，确保工具名和参数始终成对（见 [`InFlightToolCall`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/InFlightToolCall)）。
- <span id="member-displayed_tool_call_ids-9"></span>[`displayed_tool_call_ids`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/displayed_tool_call_ids)（`set[str]`）：在非交互模式中已打印过调用行的工具调用 ID。
- <span id="member-emitted_tool_use_ids-10"></span>[`emitted_tool_use_ids`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/emitted_tool_use_ids)（`set[str]`）：已经发出 `tool.use` 的工具调用 ID。一次运行中只增不减，因此即使结果到达后又收到原调用的参数片段，每个 ID 最多触发一次 `tool.use`，与 TUI 的 `displayed_tool_ids` 类似。关联结果及处理未返回结果的调用使用单独的 `in_flight_tool_calls`，其记录会在收到对应结果时删除。
- <span id="member-pending_interrupts-11"></span>[`pending_interrupts`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/pending_interrupts)（`dict[str, HITLRequest]`）：将中断 ID 映射到已验证、正在等待人工决定的 HITL 请求。
- <span id="member-hitl_response-12"></span>[`hitl_response`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/hitl_response)（`dict[str, dict[str, list[dict[str, str]]]]`）：将中断 ID 映射到含有 `'decisions'` 键的字典。其值是决定记录的列表，每条记录的 `'type'` 为 `'approve'` 或 `'reject'`。处理完 HITL 请求后，用此数据恢复智能体运行。
- <span id="member-pending_hook_interrupts-13"></span>[`pending_hook_interrupts`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/pending_hook_interrupts)（`dict[str, object]`）：等待客户端处理的原始 Hooks v2 调用中断负载。
- <span id="member-hook_response-14"></span>[`hook_response`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/hook_response)（`dict[str, Any]`）：已处理的 Hooks v2 中断恢复值，以中断 ID 为键。
- <span id="member-skill_trust_response-15"></span>[`skill_trust_response`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/skill_trust_response)（`dict[str, dict[str, bool]]`）：拒绝服务器端技能信任请求的记录，以中断 ID 为键。记录在处理流时写入，因此不会像其他响应一样在恢复前清除。
- <span id="member-hooks-16"></span>[`hooks`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/hooks)（`HooksManager`）：此无交互会话中客户端的 Hooks v2 协调器。
- <span id="member-transcript-17"></span>[`transcript`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/transcript)（`TranscriptRecorder | None`）：记录已完成的主智能体流消息和已识别子智能体的流消息。
- <span id="member-active_model-18"></span>[`active_model`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/active_model)（`str | None`）：记录在精简版生命周期事件中的模型。
- <span id="member-summarization_observed-19"></span>[`summarization_observed`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/summarization_observed)（`bool`）：当前输出流是否已跨过一次上下文压缩边界。
- <span id="member-completed_compaction_ids-20"></span>[`completed_compaction_ids`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/completed_compaction_ids)（`set[str]`）：压缩边界后的生命周期事件已经触发的压缩工具结果 ID。
- <span id="member-session_end_fired-21"></span>[`session_end_fired`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/session_end_fired)（`bool`）：无交互客户端会话是否已经发出结束事件。
- <span id="member-interrupt_occurred-22"></span>[`interrupt_occurred`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/interrupt_occurred)（`bool`）：当前这轮处理输出流期间，是否收到过 HITL 中断。
- <span id="member-stats-23"></span>[`stats`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/stats)（`SessionStats`）：该流已累积的模型用量统计。
- <span id="member-recorded_usage_requests-24"></span>[`recorded_usage_requests`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/recorded_usage_requests)（`dict[UsageLedgerKey, RecordedRequest]`）：当前无交互运行中已计入统计的请求。已知调用键时使用 `ModelInvocationKey`，通过 `MessageUsageKey` 提供限定在该次模型尝试范围内的别名或后备键（见 `UsageLedgerKey`）。此记录在多次 HITL 恢复处理之间只增不减，因此重放消息不会重复累计请求数、token 数或费用。每轮通过 `finalize_recorded_requests` 关闭该轮记录，使同样的保证也适用于重放的分块消息：仍开放的分块请求允许更新，如果不在轮次边界关闭，重放片段会再次被并入。关闭时也会生成不限定尝试范围的消息别名，因为恢复时重放消息并没有开放的尝试范围。
- <span id="member-spinner-25"></span>[`spinner`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/spinner)（`_ConsoleSpinner | None`）：详细模式下智能体工作时可显示的动态进度指示器。
- <span id="member-show_rubric_iterations-26"></span>[`show_rubric_iterations`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/show_rubric_iterations)（`bool`）：评分标准的生命周期消息是否显示迭代轮次。
- <span id="member-active_attempts-27"></span>[`active_attempts`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/active_attempts)（`dict[tuple[str, ...], _AttemptLifecycleScope]`）：当前尚未结束的模型尝试生命周期范围，以输出流命名空间为键。`model_attempt` 开始事件登记尝试，完成或重试事件结束尝试。命名空间中有正在进行的尝试时，用三元组 `(namespace, call_id, attempt)` 限定用量统计的范围。这样即使重试复用了模型提供方的消息 ID，也不会更新那次失败请求的用量。没有正在进行的尝试时，沿用不区分尝试范围的旧记录方式（`attempt_scope=None`）。
- <span id="member-attempt_buffer_offsets-28"></span>[`attempt_buffer_offsets`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/attempt_buffer_offsets)（`dict[tuple[tuple[str, ...], str, int], int]`）：每次尝试开始时的 `full_response` 长度，以 `(namespace, call_id, attempt)` 为键。在 `--no-stream` 模式下，失败尝试的文本尚未写入标准输出，因此会按此偏移量截回。
- <span id="member-pending_tool_status_lines-29"></span>[`pending_tool_status_lines`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/pending_tool_status_lines)（`list[str]`）：`--no-stream` 模式中暂存的工具调用状态行。产生这些记录的尝试成功完成后才输出，因此失败尝试不会在标准输出中留下这些记录。
- <span id="member-settled_attempts-30"></span>[`settled_attempts`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/settled_attempts)（`set[tuple[tuple[str, ...], str, int]]`）：已按被替代处理的尝试，以 `(namespace, call_id, failed_attempt)` 为键。即使找不到匹配范围，系统也会处理被替代的尝试，以免生命周期事件丢失时只回退一部分状态。单凭范围无法区分同一次尝试的首次 `model_retry` 和重复事件，因此在此记录其标识。遇到重复事件时不做任何操作，避免再次标记边界和生成一组已处理的工具行。
- <span id="member-transcript_agent_ids-31"></span>[`transcript_agent_ids`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/StreamState/transcript_agent_ids)（`dict[tuple[str, ...], str]`）：从嵌套消息元数据中发现的转录智能体 ID，以输出流命名空间为键。每个命名空间只对应一个子智能体，因此首次发现的 ID 用于确定其生命周期事件的暂存范围。某个智能体从未通过流发出消息时，其嵌套生命周期事件按命名空间标签暂存。
