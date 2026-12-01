---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy"
title: "DockerExecutionPolicy"
qualifiedName: "langchain.agents.middleware._execution.DockerExecutionPolicy"
descriptionZh: "在专用 Docker 容器内运行 Shell。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L266"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在专用 Docker 容器内运行 Shell。

当命令来自不受信任的用户，或需要将各会话相互隔离时，可考虑容器策略。会话使用临时工作区时，默认不绑定挂载，减少主机文件的暴露范围。容器默认不接入网络（`--network none`），也可通过 `read_only_rootfs` 将根文件系统设为只读，并通过 `user` 以指定身份运行。

此策略的安全边界取决于 Docker 守护进程的配置。应使用已加固的主机，例如采用无根模式或 AppArmor/SELinux，并审查通过 `extra_run_args` 附加的卷和权限。默认镜像是 `python:3.12-alpine3.19`；需要预装工具时可指定合适的镜像。

## 签名 {#signature}

```python
DockerExecutionPolicy(
    command_timeout: float = 30.0,
    startup_timeout: float = 30.0,
    termination_timeout: float = 10.0,
    max_output_lines: int = 100,
    max_output_bytes: int | None = None,
    binary: str = 'docker',
    image: str = 'python:3.12-alpine3.19',
    remove_container_on_exit: bool = True,
    network_enabled: bool = False,
    extra_run_args: Sequence[str] | None = None,
    memory_bytes: int | None = None,
    cpu_time_seconds: typing.Any | None = None,
    cpus: str | None = None,
    read_only_rootfs: bool = False,
    user: str | None = None,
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
    binary: str = 'docker',
    image: str = 'python:3.12-alpine3.19',
    remove_container_on_exit: bool = True,
    network_enabled: bool = False,
    extra_run_args: Sequence[str] | None = None,
    memory_bytes: int | None = None,
    cpu_time_seconds: typing.Any | None = None,
    cpus: str | None = None,
    read_only_rootfs: bool = False,
    user: str | None = None,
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
| `image` | `str` |
| `remove_container_on_exit` | `bool` |
| `network_enabled` | `bool` |
| `extra_run_args` | `Sequence[str] \| None` |
| `memory_bytes` | `int \| None` |
| `cpu_time_seconds` | `typing.Any \| None` |
| `cpus` | `str \| None` |
| `read_only_rootfs` | `bool` |
| `user` | `str \| None` |

**说明：** 绑定挂载是否发生取决于工作区；中间件自行创建的临时工作区不绑定到容器。隔离效果还取决于容器运行权限、挂载和镜像来源。

## 属性 {#properties}

- <span id="member-binary-0"></span>[`binary`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/binary)：用来启动容器的 Docker CLI 可执行文件名或路径，默认为 `'docker'`。
- <span id="member-image-1"></span>[`image`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/image)：用于启动 Shell 会话的容器镜像，默认为 `'python:3.12-alpine3.19'`。
- <span id="member-remove_container_on_exit-2"></span>[`remove_container_on_exit`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/remove_container_on_exit)：容器退出后是否自动移除容器；默认为 `True`。
- <span id="member-network_enabled-3"></span>[`network_enabled`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/network_enabled)：是否允许容器使用 Docker 所配置的网络。默认为 `False`，此时容器不接入网络。
- <span id="member-extra_run_args-4"></span>[`extra_run_args`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/extra_run_args)：传给 Docker CLI 的附加运行参数。应由可信的部署配置提供，并按部署的隔离要求审查。
- <span id="member-memory_bytes-5"></span>[`memory_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/memory_bytes)：可选的容器内存字节数上限。提供时必须为正数。
- <span id="member-cpu_time_seconds-6"></span>[`cpu_time_seconds`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/cpu_time_seconds)：Docker 执行策略不支持按秒限制累计 CPU 时间。必须保留 `None`；提供其他值会抛出 `RuntimeError`。CPU 容量使用 `cpus` 配置。
- <span id="member-cpus-7"></span>[`cpus`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/cpus)：可选的 Docker CPU 容量上限。提供时必须是非空字符串；它不是累计 CPU 时间。
- <span id="member-read_only_rootfs-8"></span>[`read_only_rootfs`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/read_only_rootfs)：是否将容器根文件系统设为只读。此设置不等同于将挂载的工作目录设为只读。
- <span id="member-user-9"></span>[`user`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/user)：指定容器内运行 Shell 的用户。提供时必须是非空字符串；`None` 表示不覆盖镜像配置的用户。

## 方法 {#methods}

- <span id="member-spawn-0"></span>[`spawn()`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/spawn)：为持久 Shell 会话启动配置好的 Docker 容器，返回承载该会话的 Docker CLI 子进程对象。

## 继承的成员 {#inherited-members}

### `BaseExecutionPolicy`

- <span id="inherited-BaseExecutionPolicy-command_timeout-0"></span>[`command_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/command_timeout)
- <span id="inherited-BaseExecutionPolicy-startup_timeout-1"></span>[`startup_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/startup_timeout)
- <span id="inherited-BaseExecutionPolicy-termination_timeout-2"></span>[`termination_timeout`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/termination_timeout)
- <span id="inherited-BaseExecutionPolicy-max_output_lines-3"></span>[`max_output_lines`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_lines)
- <span id="inherited-BaseExecutionPolicy-max_output_bytes-4"></span>[`max_output_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/max_output_bytes)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
