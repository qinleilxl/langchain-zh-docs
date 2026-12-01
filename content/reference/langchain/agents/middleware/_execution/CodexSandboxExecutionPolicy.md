---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy"
title: "CodexSandboxExecutionPolicy"
qualifiedName: "langchain.agents.middleware._execution.CodexSandboxExecutionPolicy"
descriptionZh: "通过 Codex CLI 沙箱启动 Shell。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L190"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过 Codex CLI 沙箱启动 Shell。

已安装 Codex CLI 且需要额外限制文件系统访问和系统调用时，可使用此策略。macOS 和 Linux 分别使用 Seatbelt 和 Landlock/seccomp 提供的能力。命令仍在主机上运行，但受 CLI 选定的沙箱约束。如果找不到 Codex 可执行文件，或环境不具备必要的内核特性（例如某些容器不支持 Landlock），启动会失败并抛出 `RuntimeError`。

`config_overrides` 用于把沙箱配置与所用的 Codex CLI 配置对齐。此策略本身不限制 CPU 或内存；如有需要，可配合主机级限制，例如 cgroups 或容器资源限制。

## 签名 {#signature}

```python
CodexSandboxExecutionPolicy(
    command_timeout: float = 30.0,
    startup_timeout: float = 30.0,
    termination_timeout: float = 10.0,
    max_output_lines: int = 100,
    max_output_bytes: int | None = None,
    binary: str = 'codex',
    platform: typing.Literal['auto', 'macos', 'linux'] = 'auto',
    config_overrides: Mapping[str, typing.Any] = dict(),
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
    binary: str = 'codex',
    platform: typing.Literal['auto', 'macos', 'linux'] = 'auto',
    config_overrides: Mapping[str, typing.Any] = dict(),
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
| `binary` | `str` |
| `platform` | `typing.Literal['auto', 'macos', 'linux']` |
| `config_overrides` | `Mapping[str, typing.Any]` |

**说明：** 构造签名里的 `dict()` 表示 `config_overrides` 使用 `field(default_factory=dict)`，而不是共享的可变默认值。

## 属性 {#properties}

- <span id="member-binary-0"></span>[`binary`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/binary)：用作沙箱启动器的 Codex CLI 可执行文件名或路径，默认为 `'codex'`。
- <span id="member-platform-1"></span>[`platform`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/platform)：要使用的沙箱平台。默认 `'auto'` 根据主机自动判断，也可指定 `'macos'` 或 `'linux'`。
- <span id="member-config_overrides-2"></span>[`config_overrides`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/config_overrides)：传给 Codex CLI 的配置覆盖项。未提供时，每个策略实例获得自己的空字典。

## 方法 {#methods}

- <span id="member-spawn-0"></span>[`spawn()`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/spawn)：通过对应平台的 Codex CLI 沙箱启动持久 Shell，返回子进程对象。

## 继承的成员 {#inherited-members}

### `BaseExecutionPolicy`

- <span id="inherited-BaseExecutionPolicy-command_timeout-0"></span>[`command_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/command_timeout)
- <span id="inherited-BaseExecutionPolicy-startup_timeout-1"></span>[`startup_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/startup_timeout)
- <span id="inherited-BaseExecutionPolicy-termination_timeout-2"></span>[`termination_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/termination_timeout)
- <span id="inherited-BaseExecutionPolicy-max_output_lines-3"></span>[`max_output_lines`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_lines)
- <span id="inherited-BaseExecutionPolicy-max_output_bytes-4"></span>[`max_output_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_bytes)
