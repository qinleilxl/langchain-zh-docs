---
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware"
title: "ShellToolMiddleware"
kind: "class"
descriptionZh: "为智能体注册一个复用同一 Shell 会话的工具。"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolMiddleware"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L518"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为智能体注册一个复用同一 Shell 会话的工具。

此中间件提供一个常驻的 Shell 会话。请根据部署环境的安全要求选择执行策略：

- [`HostExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy)：允许完整访问宿主环境。适用于可信场景，例如智能体已经运行在提供隔离的容器或虚拟机中。
- [`CodexSandboxExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy)：如果可用，复用 Codex CLI 沙箱，对系统调用和文件系统访问施加额外限制。
- [`DockerExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy)：每次运行智能体时启动一个独立的 Docker 容器，提供更严格的隔离，并支持将根文件系统设为只读、重新映射用户。

不指定执行策略时，默认使用 `HostExecutionPolicy`。

## 签名 {#signature}

```python
ShellToolMiddleware(
    self,
    workspace_root: str | Path | None = None,
    *,
    startup_commands: tuple[str, ...] | list[str] | str | None = None,
    shutdown_commands: tuple[str, ...] | list[str] | str | None = None,
    execution_policy: BaseExecutionPolicy | None = None,
    redaction_rules: tuple[RedactionRule, ...] | list[RedactionRule] | None = None,
    tool_description: str | None = None,
    tool_name: str = SHELL_TOOL_NAME,
    shell_command: Sequence[str] | str | None = None,
    env: Mapping[str, Any] | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="workspace_root"></span>`workspace_root` | `str \| Path \| None` | 否 | Shell 会话的工作目录。不传时，在智能体开始运行时创建临时目录，运行结束后删除。 默认值：`None`。 |
| <span id="startup_commands"></span>`startup_commands` | `tuple[str, ...] \| list[str] \| str \| None` | 否 | 可选。会话启动后依次执行的命令。 默认值：`None`。 |
| <span id="shutdown_commands"></span>`shutdown_commands` | `tuple[str, ...] \| list[str] \| str \| None` | 否 | 可选。会话关闭前依次执行的命令。 默认值：`None`。 |
| <span id="execution_policy"></span>`execution_policy` | `BaseExecutionPolicy \| None` | 否 | 控制超时、输出限制和资源配置的执行策略。默认使用 `HostExecutionPolicy` 在宿主环境中执行。 默认值：`None`。 |
| <span id="redaction_rules"></span>`redaction_rules` | `tuple[RedactionRule, ...] \| list[RedactionRule] \| None` | 否 | 可选。命令输出交给模型前，对其中的敏感内容进行遮盖的规则。请留意下文的安全警告。 默认值：`None`。 |
| <span id="tool_description"></span>`tool_description` | `str \| None` | 否 | 可选。覆盖注册到智能体的 Shell 工具的描述。 默认值：`None`。 |
| <span id="tool_name"></span>`tool_name` | `str` | 否 | 注册的 Shell 工具名称。`SHELL_TOOL_NAME` 的值为 `'shell'`。 默认值：`SHELL_TOOL_NAME`。 |
| <span id="shell_command"></span>`shell_command` | `Sequence[str] \| str \| None` | 否 | 可选。用于启动常驻会话的 Shell 可执行文件（字符串）或参数序列。默认使用由实现决定的 Bash 启动命令。 默认值：`None`。 |
| <span id="env"></span>`env` | `Mapping[str, Any] \| None` | 否 | 可选。提供给 Shell 会话的环境变量，在执行命令前会将值转为字符串。不传时，会话继承父进程的环境变量。 默认值：`None`。 |

> [!WARNING]
> 遮盖规则只处理命令执行后的输出。使用 `HostExecutionPolicy` 时，这些规则无法阻止密钥或其他敏感数据被传出。

## 继承关系 {#extends}

- [`AgentMiddleware[ShellToolState[ResponseT], ContextT, ResponseT]`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    workspace_root: str | Path | None = None,
    *,
    startup_commands: tuple[str, ...] | list[str] | str | None = None,
    shutdown_commands: tuple[str, ...] | list[str] | str | None = None,
    execution_policy: BaseExecutionPolicy | None = None,
    redaction_rules: tuple[RedactionRule, ...] | list[RedactionRule] | None = None,
    tool_description: str | None = None,
    tool_name: str = SHELL_TOOL_NAME,
    shell_command: Sequence[str] | str | None = None,
    env: Mapping[str, Any] | None = None,
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-state_schema-0"></span>`state_schema`：保存 Shell 会话资源的智能体状态模式，使用 `ShellToolState`。
- <span id="member-tools-1"></span>`tools`：此中间件注册的工具列表，包含 Shell 工具。

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/before_agent)：启动 Shell 会话并运行启动命令，返回应保存到智能体状态中的会话资源。
- <span id="member-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/abefore_agent)：异步启动 Shell 会话并运行启动命令，返回应保存到智能体状态中的会话资源。
- <span id="member-after_agent-2"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/after_agent)：智能体运行结束后，执行关闭命令并释放会话资源。
- <span id="member-aafter_agent-3"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/aafter_agent)：智能体运行结束后，异步执行关闭命令并释放会话资源。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)：此中间件钩子的可选追踪策略。
- <span id="inherited-AgentMiddleware-transformers-1"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)：中间件注册的流转换器工厂。
- <span id="inherited-AgentMiddleware-name-2"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)：此中间件实例的名称。
- <span id="inherited-AgentMiddleware-before_model-0"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)：调用模型前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_model-1"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)：调用模型前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)：模型调用后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_model-3"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)：模型调用后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_model_call-4"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)：拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-awrap_model_call-5"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)：异步拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-wrap_tool_call-6"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)：拦截工具执行，可用于重试、监控或修改调用。
- <span id="inherited-AgentMiddleware-awrap_tool_call-7"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)：异步拦截工具执行，可用于重试、监控或修改调用。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
