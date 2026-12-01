---
source: https://reference.langchain.com/python/deepagents/backends/local_shell/LocalShellBackend
title: LocalShellBackend
kind: class
descriptionZh: 文件系统后端，可直接在宿主系统执行本地 Shell 命令。
status: translated
qualifiedName: deepagents.backends.local_shell.LocalShellBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/local_shell.py#L27
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

在本地执行 Shell 命令的文件系统后端。

继承 `FilesystemBackend`，并增加命令执行能力。命令直接在宿主系统执行，没有沙箱、进程隔离或额外的安全限制。

> **安全警告**
>
> 该后端让智能体既可直接访问本地文件系统，又可不受后端约束地执行 Shell 命令。仅在合适的环境中谨慎使用。
>
> **适用场景：** 本地开发命令行工具；你信任智能体所运行代码的个人开发环境；已妥善管理机密的 CI/CD 流水线。
>
> **不适用场景：** 生产环境（如 Web 服务、API 或多租户系统），以及处理不受信任的输入或运行不受信任的代码。生产环境应改用 `StateBackend`、`StoreBackend`，或扩展 `BaseSandbox` 实现隔离。
>
> **风险：** 智能体以当前用户的权限执行任意 Shell 命令，并能读取该用户可访问的文件，包括 API 密钥、凭据、`.env` 和 SSH 密钥。若还启用了网络工具，机密可能因 SSRF 泄露。文件修改或命令的影响可能永久保留且无法撤销；智能体也可以安装软件、修改系统文件和启动进程。命令在宿主系统上运行，不受进程隔离或 CPU、内存、磁盘配额约束。
>
> **建议：** Shell 可绕过文件系统限制，应将人工审批（HITL）中间件作为首要防护，在执行前审核并批准所有操作。只在专用开发环境使用，避免共享或生产系统；不要将后端暴露给不受信任的用户，也不要执行不受信任的代码。如果生产环境需要执行代码，请扩展 `BaseSandbox`，在容器、虚拟机等正确隔离的环境中运行。
>
> **说明：** 开启 Shell 后，`virtual_mode=True` 等路径限制不能保护宿主文件系统，因为命令可以访问系统上任意有权访问的路径。

## 签名 {#signature}

```python
LocalShellBackend(
    self,
    root_dir: str | Path | None = None,
    *,
    virtual_mode: bool = True,
    timeout: int = DEFAULT_EXECUTE_TIMEOUT,
    max_output_bytes: int = 100000,
    env: dict[str, str] | None = None,
    inherit_env: bool = False,
)
```

## 参数 {#parameters}

### `root_dir` {#root_dir}

类型：`str | Path | None`。可选。默认值：`None`。

文件操作和 Shell 命令使用的工作目录，默认为当前工作目录。为 `virtual_mode=False` 时，按原样使用路径，智能体可通过绝对路径或 `..` 访问根目录外的文件；为 `True` 时，此目录用作文件操作的虚拟根，可与 `CompositeBackend` 配合。这个设置不限制 Shell 命令。

### `virtual_mode` {#virtual_mode}

类型：`bool`。可选。默认值：`True`。

是否为文件操作启用虚拟路径。默认 `True`，以 `root_dir` 为虚拟根，例如 `/file.txt` 映射到 `{root_dir}/file.txt`，并禁止路径穿越（`..` 和 `~`）。`CompositeBackend` 可以移除前缀并向不同的后端传递规范化路径。此设定仅影响文件操作；`execute()` 执行的命令不受限制，可访问宿主系统上的其他路径。

### `timeout` {#timeout}

类型：`int`。可选。默认值：`DEFAULT_EXECUTE_TIMEOUT`。

等待 Shell 命令执行的最长时间（秒），默认为 120 秒。超时会终止命令。可为单次调用传入 `execute(timeout=...)` 覆盖默认值。

### `max_output_bytes` {#max_output_bytes}

类型：`int`。可选。默认值：`100000`。

捕获命令输出的最大字节数，超出部分会被截断。默认为 100,000 字节。

### `env` {#env}

类型：`dict[str, str] | None`。可选。默认值：`None`。

提供给 Shell 命令的环境变量。为 `None` 时从空环境启动，除非设置了 `inherit_env=True`。

### `inherit_env` {#inherit_env}

类型：`bool`。可选。默认值：`False`。

是否继承父进程的环境变量。默认 `False`，仅提供 `env` 中的变量；为 `True` 时，先继承 `os.environ`，再用 `env` 覆盖。

## 继承 {#extends}

- `FilesystemBackend`
- `SandboxBackendProtocol`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    root_dir: str | Path | None = None,
    *,
    virtual_mode: bool = True,
    timeout: int = DEFAULT_EXECUTE_TIMEOUT,
    max_output_bytes: int = 100000,
    env: dict[str, str] | None = None,
    inherit_env: bool = False,
) -> None
```

| 名称 | 类型 |
|------|------|
| `root_dir` | `str \| Path \| None` |
| `virtual_mode` | `bool` |
| `timeout` | `int` |
| `max_output_bytes` | `int` |
| `env` | `dict[str, str] \| None` |
| `inherit_env` | `bool` |

## 属性 {#properties}

- <span id="member-id-0"></span>[`id: str`](https://reference.langchain.com/python/deepagents/backends/local_shell/LocalShellBackend/id)

## 方法 {#methods}

- <span id="member-execute-0"></span>[`execute()`](https://reference.langchain.com/python/deepagents/backends/local_shell/LocalShellBackend/execute)

## 继承的成员

### `FilesystemBackend`

- <span id="inherited-FilesystemBackend-cwd-0"></span>[`cwd`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/cwd)
- <span id="inherited-FilesystemBackend-virtual_mode-1"></span>[`virtual_mode`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/virtual_mode)
- <span id="inherited-FilesystemBackend-max_file_size_bytes-2"></span>[`max_file_size_bytes`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/max_file_size_bytes)
- <span id="inherited-FilesystemBackend-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/ls)
- <span id="inherited-FilesystemBackend-read-1"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/read)
- <span id="inherited-FilesystemBackend-write-2"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/write)
- <span id="inherited-FilesystemBackend-edit-3"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/edit)
- <span id="inherited-FilesystemBackend-delete-4"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/delete)
- <span id="inherited-FilesystemBackend-grep-5"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/grep)
- <span id="inherited-FilesystemBackend-agrep-6"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/agrep)
- <span id="inherited-FilesystemBackend-glob-7"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/glob)
- <span id="inherited-FilesystemBackend-upload_files-8"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/upload_files)
- <span id="inherited-FilesystemBackend-download_files-9"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/download_files)

### `SandboxBackendProtocol`

- <span id="inherited-SandboxBackendProtocol-aexecute-0"></span>[`aexecute()`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol/aexecute)

### `BackendProtocol`

- <span id="inherited-BackendProtocol-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/ls)
- <span id="inherited-BackendProtocol-als-1"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)
- <span id="inherited-BackendProtocol-read-2"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/read)
- <span id="inherited-BackendProtocol-aread-3"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)
- <span id="inherited-BackendProtocol-grep-4"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/grep)
- <span id="inherited-BackendProtocol-agrep-5"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)
- <span id="inherited-BackendProtocol-glob-6"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/glob)
- <span id="inherited-BackendProtocol-aglob-7"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)
- <span id="inherited-BackendProtocol-write-8"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/write)
- <span id="inherited-BackendProtocol-awrite-9"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)
- <span id="inherited-BackendProtocol-edit-10"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/edit)
- <span id="inherited-BackendProtocol-aedit-11"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)
- <span id="inherited-BackendProtocol-delete-12"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/delete)
- <span id="inherited-BackendProtocol-adelete-13"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)
- <span id="inherited-BackendProtocol-upload_files-14"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/upload_files)
- <span id="inherited-BackendProtocol-aupload_files-15"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-download_files-16"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/download_files)
- <span id="inherited-BackendProtocol-adownload_files-17"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)
