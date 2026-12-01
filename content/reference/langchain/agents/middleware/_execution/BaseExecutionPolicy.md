---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy"
title: "BaseExecutionPolicy"
qualifiedName: "langchain.agents.middleware._execution.BaseExecutionPolicy"
descriptionZh: "持久 Shell 会话的执行策略接口。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L56"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

持久 Shell 会话的执行策略接口。

具体子类定义如何启动 Shell 进程，以及对该进程施加哪些限制。

每种策略都有各自的安全边界和适用环境。`HostExecutionPolicy` 适用于受信任的本机运行；需要额外的系统调用限制且环境支持 Codex CLI 沙箱时，可使用 `CodexSandboxExecutionPolicy`；需要通过 Docker 隔离会话时，可使用 `DockerExecutionPolicy`。

## 签名 {#signature}

```python
BaseExecutionPolicy(
    command_timeout: float = 30.0,
    startup_timeout: float = 30.0,
    termination_timeout: float = 10.0,
    max_output_lines: int = 100,
    max_output_bytes: int | None = None,
)
```

## 继承关系 {#extends}

- `abc.ABC`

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

**说明：** 这是抽象数据类，具体子类提供 `spawn()`。超时、输出截断和隔离是不同的约束；设置前两者不代表启用了隔离。

## 属性 {#properties}

- <span id="member-command_timeout-0"></span>[`command_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/command_timeout)：每条普通命令允许执行的最长时间，单位为秒，默认为 30 秒。关闭命令也使用此值。
- <span id="member-startup_timeout-1"></span>[`startup_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/startup_timeout)：每条启动命令允许执行的最长时间，单位为秒，默认为 30 秒。不控制创建 Shell 子进程的用时。
- <span id="member-termination_timeout-2"></span>[`termination_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/termination_timeout)：清理或重启时等待 Shell 进程结束的时限，单位为秒，默认为 10 秒。
- <span id="member-max_output_lines-3"></span>[`max_output_lines`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_lines)：用于截断命令输出的行数阈值，默认为 100，必须为正数。
- <span id="member-max_output_bytes-4"></span>[`max_output_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_bytes)：用于截断命令输出的字节数阈值；`None` 表示不设字节上限。行数上限仍然生效。

## 方法 {#methods}

- <span id="member-spawn-0"></span>[`spawn()`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/spawn)：按具体执行策略启动用于持久会话的 Shell 进程。
