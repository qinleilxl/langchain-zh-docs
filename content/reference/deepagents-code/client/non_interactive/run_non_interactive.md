---
source: https://reference.langchain.com/python/deepagents-code/client/non_interactive/run_non_interactive
title: run_non_interactive
kind: function
descriptionZh: 以非交互模式运行一项任务，然后退出。
qualifiedName: deepagents_code.client.non_interactive.run_non_interactive
version: 0.2.8
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/deepagents_code/client/non_interactive.py#L2781
licenseSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/LICENSE
status: translated
---

以非交互模式运行一项任务，然后退出。

这是异步函数。创建智能体时设定 `interactive=False`，系统提示词也会相应调整，让智能体在无界面的环境中自主运行：不提澄清问题，按合理假设继续。

Shell 访问和自动批准由 `--shell-allow-list` 控制：

- 未设置：禁用 shell，自动批准其他所有工具。
- 设为 `recommended` 或显式提供允许列表：启用 shell，只允许运行列表中的命令；非 shell 工具一律批准。
- 设为 `all`：启用 shell，允许任意命令，自动批准全部工具。

显示启动信息时不会同步查询 LangSmith URL。后台线程会并行查找该线程的 URL；若查到，任务结束后会显示。

## 签名 {#signature}

```python
run_non_interactive(
    message: str,
    assistant_id: str = DEFAULT_AGENT_NAME,
    model_name: str | None = None,
    model_params: dict[str, Any] | None = None,
    sandbox_type: str = 'none',
    sandbox_id: str | None = None,
    sandbox_snapshot_name: str | None = None,
    sandbox_setup: str | None = None,
    *,
    cli_max_retries: int | None = None,
    summarization_model: str | None = None,
    initial_skill: str | None = None,
    startup_cmd: str | None = None,
    profile_override: dict[str, Any] | None = None,
    quiet: bool = False,
    stream: bool = True,
    show_reasoning: bool = False,
    mcp_config_path: str | None = None,
    no_mcp: bool = False,
    trust_project_mcp: bool = False,
    enable_interpreter: bool | None = None,
    interpreter_ptc: str | list[str] | None = None,
    interpreter_ptc_acknowledge_unsafe: bool = False,
    allow_fs_tools: list[FsToolName] | None = None,
    max_turns: int | None = None,
    rubric: str | None = None,
    rubric_model: str | None = None,
    rubric_max_iterations: int | None = None,
    recursion_limit: int | None = None,
    trust_project_hooks: bool = False,
    trust_project_extensions: bool = False,
    extension_paths: tuple[str, ...] = (),
    resume: ResumeRequest | None = None,
) -> int
```

## 参数 {#parameters}

| 名称 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `str` | 是 | 要运行的任务或消息。 |
| <span id="assistant_id"></span>`assistant_id` | `str` | 否 | 存储记忆时使用的智能体标识符，默认是 `DEFAULT_AGENT_NAME`。 |
| <span id="model_name"></span>`model_name` | `str \| None` | 否 | 可选的模型名称，默认是 `None`。 |
| <span id="model_params"></span>`model_params` | `dict[str, Any] \| None` | 否 | 从 `--model-params` 传给模型的额外关键字参数，覆盖配置文件中的值。默认是 `None`。 |
| <span id="cli_max_retries"></span>`cli_max_retries` | `int \| None` | 否 | 显式指定的 `--max-retries` 值，默认是 `None`。 |
| <span id="summarization_model"></span>`summarization_model` | `str \| None` | 否 | 仅用于上下文压缩摘要的模型配置，默认是 `None`。 |
| <span id="sandbox_type"></span>`sandbox_type` | `str` | 否 | 沙箱类型：`'none'`、`'agentcore'`、`'daytona'`、`'langsmith'`、`'modal'` 或 `'runloop'`。默认是 `'none'`。 |
| <span id="sandbox_id"></span>`sandbox_id` | `str \| None` | 否 | 要复用的现有沙箱 ID，默认是 `None`。 |
| <span id="sandbox_snapshot_name"></span>`sandbox_snapshot_name` | `str \| None` | 否 | LangSmith 快照名称或 Runloop 蓝图名称，默认是 `None`。 |
| <span id="sandbox_setup"></span>`sandbox_setup` | `str \| None` | 否 | 可选的初始化脚本路径。沙箱创建之后会在其中运行该脚本。默认是 `None`。 |
| <span id="initial_skill"></span>`initial_skill` | `str \| None` | 否 | 可选的技能名称。SDK 会在首次调用模型前固定该技能的指令。默认是 `None`。 |
| <span id="startup_cmd"></span>`startup_cmd` | `str \| None` | 否 | 智能体运行前执行的 shell 命令，默认是 `None`。它的输出与其他应用消息使用相同的控制台输出位置：默认写入标准输出，设置 `-q` 时写入标准错误。命令以非零状态退出或超时时，只发出警告，不中止任务。 |
| <span id="profile_override"></span>`profile_override` | `dict[str, Any] \| None` | 否 | `--profile-override` 提供的额外配置字段，叠加到配置文件中的配置覆盖项上。默认是 `None`。 |
| <span id="quiet"></span>`quiet` | `bool` | 否 | 为 `True` 时，将所有控制台输出重定向到标准错误，包括标题、状态消息、工具通知、HITL 决定和错误；标准输出只保留智能体的响应正文。默认是 `False`。 |
| <span id="stream"></span>`stream` | `bool` | 否 | 为 `True`（默认）时，文本片段一到达就写入标准输出。为 `False` 时，先缓存整份响应，智能体运行结束后再一次性写入标准输出。 |
| <span id="show_reasoning"></span>`show_reasoning` | `bool` | 否 | 将模型提供方提供的推理内容即时写入标准错误，每个阶段只显示一次 `Reasoning:` 标题。推理内容不会缓存到最终响应，因此即使 `stream=False`，也会即时输出。默认是 `False`。 |
| <span id="mcp_config_path"></span>`mcp_config_path` | `str \| None` | 否 | 可选的 MCP 服务器 JSON 配置文件路径。合并时优先级最高，会覆盖自动发现的配置。默认是 `None`。 |
| <span id="no_mcp"></span>`no_mcp` | `bool` | 否 | 禁止加载所有 MCP 工具。默认是 `False`。 |
| <span id="trust_project_mcp"></span>`trust_project_mcp` | `bool` | 否 | 为 `True` 时允许使用项目级 stdio MCP 服务器。为 `False`（默认）时，静默跳过这些服务器。 |
| <span id="enable_interpreter"></span>`enable_interpreter` | `bool \| None` | 否 | 是否为主智能体启用 JS 解释器（`js_eval`）中间件。默认为 `None`，使用取决于沙箱类型的默认行为。 |
| <span id="interpreter_ptc"></span>`interpreter_ptc` | `str \| list[str] \| None` | 否 | 为本次调用覆盖 `js_eval` 的 PTC 允许列表。默认是 `None`。 |
| <span id="interpreter_ptc_acknowledge_unsafe"></span>`interpreter_ptc_acknowledge_unsafe` | `bool` | 否 | 不处于 `auto_approve` 模式时，对 `interpreter_ptc="all"` 作出显式确认。默认是 `False`。 |
| <span id="allow_fs_tools"></span>`allow_fs_tools` | `list[FsToolName] \| None` | 否 | `--allow-fs-tools` 提供的允许列表，用于设定 `FilesystemMiddleware` 的 `tools` 参数。默认为 `None`，沿用 SDK 的默认设置（所有工具）。 |
| <span id="max_turns"></span>`max_turns` | `int \| None` | 否 | 可选的智能体总轮数上限。默认为 `None`，使用内部的安全上限。 |
| <span id="rubric"></span>`rubric` | `str \| None` | 否 | 供 `RubricMiddleware` 使用的验收标准。提供标准后，智能体会反复自评，直到满足标准。默认为 `None`，关闭按标准评分。 |
| <span id="rubric_model"></span>`rubric_model` | `str \| None` | 否 | 评分模型的配置。默认为 `None`，复用主模型。 |
| <span id="rubric_max_iterations"></span>`rubric_max_iterations` | `int \| None` | 否 | 每个尝试中的评分迭代次数。默认为 `None`，沿用中间件的默认值。 |
| <span id="recursion_limit"></span>`recursion_limit` | `int \| None` | 否 | 显式为主智能体指定的 `recursion_limit`。默认为 `None`，创建智能体时从运行时配置读取。 |
| <span id="trust_project_hooks"></span>`trust_project_hooks` | `bool` | 否 | 为 `True` 时加载项目的 `.deepagents/hooks.json` 中配置的处理程序。默认为 `False`，避免不受信任的仓库在未显式设置 `--trust-project-hooks` 时执行钩子命令。 |
| <span id="trust_project_extensions"></span>`trust_project_extensions` | `bool` | 否 | 允许加载项目提供的 Python 扩展。默认为 `False`，但已保存或在配置中指定的信任仍可允许服务器加载相关扩展。 |
| <span id="extension_paths"></span>`extension_paths` | `tuple[str, ...]` | 否 | 显式指定仅供本次运行使用的扩展文件或目录，默认为空元组 `()`。 |
| <span id="resume"></span>`resume` | `ResumeRequest \| None` | 否 | 继续指定的现有线程，而不是启动新线程。恢复失败时直接以状态码 `1` 退出，不会另开线程。默认是 `None`。 |

## 返回值 {#returns}

返回 `int` 类型的退出状态码：

- `0`：成功，或钩子主动停止运行。
- `1`：发生错误。
- `124`：超过 `--max-turns` 所设的轮数上限，与 GNU `timeout` 一致。
- `130`：键盘中断。
