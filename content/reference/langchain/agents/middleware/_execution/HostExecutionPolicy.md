---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy"
title: "HostExecutionPolicy"
qualifiedName: "langchain.agents.middleware._execution.HostExecutionPolicy"
descriptionZh: "直接在主机上运行 Shell。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L91"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

直接在主机上运行 Shell。

此策略适用于受信任或单租户环境，例如 CI 作业、开发工作站或已在沙箱中的容器。它可选用 CPU 和内存上限来控制进程资源消耗，但本身**不提供文件系统或网络隔离**。命令拥有执行用户的已有访问权限。

在 Linux 上，通过 `resource.prlimit` 在 Shell 启动后设置资源上限；macOS 不支持该接口，改在 `exec` 前的 `preexec_fn` 中设置。默认使用独立的进程组，以便超时时停止整个进程子树。

## 签名 {#signature}

```python
HostExecutionPolicy(
    command_timeout: float = 30.0,
    startup_timeout: float = 30.0,
    termination_timeout: float = 10.0,
    max_output_lines: int = 100,
    max_output_bytes: int | None = None,
    cpu_time_seconds: int | None = None,
    memory_bytes: int | None = None,
    create_process_group: bool = True,
)
```

## 继承关系 {#extends}

- [`BaseExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    command_timeout: float = 30.0,
    startup_timeout: float = 30.0,
    termination_timeout: float = 10.0,
    max_output_lines: int = 100,
    max_output_bytes: int | None = None,
    cpu_time_seconds: int | None = None,
    memory_bytes: int | None = None,
    create_process_group: bool = True,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `command_timeout` | `float` |
| `startup_timeout` | `float` |
| `termination_timeout` | `float` |
| `max_output_lines` | `int` |
| `max_output_bytes` | `int \| None` |
| `cpu_time_seconds` | `int \| None` |
| `memory_bytes` | `int \| None` |
| `create_process_group` | `bool` |

**说明：** 只在明确受信任的环境中使用此执行策略。CPU 和内存限制不是文件系统或网络沙箱。

## 属性 {#properties}

- <span id="member-cpu_time_seconds-0"></span>[`cpu_time_seconds`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/cpu_time_seconds)：主机 Shell 进程的可选 CPU 时间上限，以秒计。提供时必须为正数，且依赖 Python 的 `resource` 模块。
- <span id="member-memory_bytes-1"></span>[`memory_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/memory_bytes)：主机 Shell 进程的可选虚拟内存上限，以字节计。提供时必须为正数，且依赖 Python 的 `resource` 模块。
- <span id="member-create_process_group-2"></span>[`create_process_group`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/create_process_group)：是否使用独立的进程组；默认为 `True`，用于会话超时或关闭时清理进程树。

## 方法 {#methods}

- <span id="member-spawn-0"></span>[`spawn()`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/spawn)：在受信任的主机环境中启动 Shell 进程，并在平台支持时应用配置的资源上限。此方法不提供文件系统或网络隔离。

## 继承的成员 {#inherited-members}

### `BaseExecutionPolicy`

- <span id="inherited-BaseExecutionPolicy-command_timeout-0"></span>[`command_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/command_timeout)
- <span id="inherited-BaseExecutionPolicy-startup_timeout-1"></span>[`startup_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/startup_timeout)
- <span id="inherited-BaseExecutionPolicy-termination_timeout-2"></span>[`termination_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/termination_timeout)
- <span id="inherited-BaseExecutionPolicy-max_output_lines-3"></span>[`max_output_lines`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_lines)
- <span id="inherited-BaseExecutionPolicy-max_output_bytes-4"></span>[`max_output_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_bytes)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
