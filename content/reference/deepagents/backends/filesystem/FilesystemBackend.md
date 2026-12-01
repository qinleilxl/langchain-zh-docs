---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend
title: FilesystemBackend
kind: class
descriptionZh: 直接读写宿主文件系统，并可使用虚拟路径。
status: translated
qualifiedName: deepagents.backends.filesystem.FilesystemBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L92
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

直接在文件系统上读写文件的后端。

使用文件在磁盘上的实际路径访问。相对路径按当前工作目录解析。内容以纯文本读写；时间戳等元数据来自文件系统的状态信息。

> **安全警告**
>
> 此后端让智能体直接读写文件系统。请谨慎使用，并限制在合适的环境中。
>
> **适用场景：** 本地开发命令行工具（如编程助手、开发工具），或参考下方安全建议配置过的 CI/CD 流水线。
>
> **不适用场景：** Web 服务器或 HTTP API。请改用 `StateBackend`、`StoreBackend` 或沙箱后端。
>
> **风险：** 智能体可读取任何有权访问的文件，包括 API 密钥、凭据和 `.env`。如果还开放了网络工具，机密可能通过服务端请求伪造（SSRF）泄露。文件修改会永久写入，无法自动撤销。
>
> **建议：** 启用人工审批（HITL）中间件审核敏感操作；将机密移出可访问路径，尤其是在 CI/CD 中；生产环境优先选用 `StateBackend`、`StoreBackend` 或沙箱后端。通常应配合人工审批使用；若要处理不受信任的工作负载，应在正确隔离的沙箱环境中运行。
>
> **说明：** `virtual_mode=True` 主要用于虚拟路径语义，例如与 `CompositeBackend` 配合。它也可阻止路径穿越（包括 `..` 和 `~`）以及指向 `root_dir` 外部的绝对路径，但不提供沙箱或进程隔离。仅在可信的本地开发流程确实需要任意宿主路径时才设为 `False`。

## 签名 {#signature}

```python
FilesystemBackend(
    self,
    root_dir: str | Path | None = None,
    virtual_mode: bool = True,
    max_file_size_mb: int = 10,
)
```

## 参数 {#parameters}

### `root_dir` {#root_dir}

类型：`str | Path | None`。可选。默认值：`None`。

可选的文件操作根目录，默认为当前工作目录。启用 `virtual_mode`（默认）时用作虚拟根目录；关闭时只影响相对路径的解析。

### `virtual_mode` {#virtual_mode}

类型：`bool`。可选。默认值：`True`。

是否启用虚拟路径模式。主要用于与 `CompositeBackend` 配合，让路径语义不依赖具体后端；组合后端会移除路由前缀，再转发规范化的路径。为 `True` 时，路径均为锚定在 `root_dir` 下的虚拟路径，禁止路径穿越（`..`、`~`），并检查解析后的路径是否仍在根目录内。为 `False` 时，绝对路径会原样使用，相对路径从 `root_dir` 解析；绝对路径（例如 `/etc/passwd`）和包含 `..` 的相对路径都可能访问根目录之外。此模式不会限制智能体的文件系统访问范围。

### `max_file_size_mb` {#max_file_size_mb}

类型：`int`。可选。默认值：`10`。

部分操作的最大文件大小，单位为 MB，例如 grep 退回 Python 实现时。搜索会跳过超过此大小的文件。

## 继承 {#extends}

- `BackendProtocol`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    root_dir: str | Path | None = None,
    virtual_mode: bool = True,
    max_file_size_mb: int = 10,
) -> None
```

| 名称 | 类型 |
|------|------|
| `root_dir` | `str \| Path \| None` |
| `virtual_mode` | `bool` |
| `max_file_size_mb` | `int` |

## 属性 {#properties}

- <span id="member-cwd-0"></span>[`cwd`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/cwd)
- <span id="member-virtual_mode-1"></span>[`virtual_mode: virtual_mode`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/virtual_mode)
- <span id="member-max_file_size_bytes-2"></span>[`max_file_size_bytes`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/max_file_size_bytes)

## 方法 {#methods}

- <span id="member-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/ls)
- <span id="member-read-1"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/read)
- <span id="member-write-2"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/write)
- <span id="member-edit-3"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/edit)
- <span id="member-delete-4"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/delete)
- <span id="member-grep-5"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/grep)
- <span id="member-agrep-6"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/agrep)
- <span id="member-glob-7"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/glob)
- <span id="member-upload_files-8"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/upload_files)
- <span id="member-download_files-9"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/download_files)

## 继承的成员

### `BackendProtocol`

- <span id="inherited-BackendProtocol-als-0"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)
- <span id="inherited-BackendProtocol-aread-1"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)
- <span id="inherited-BackendProtocol-aglob-2"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)
- <span id="inherited-BackendProtocol-awrite-3"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)
- <span id="inherited-BackendProtocol-aedit-4"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)
- <span id="inherited-BackendProtocol-adelete-5"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)
- <span id="inherited-BackendProtocol-aupload_files-6"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-adownload_files-7"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)

## 相关指南 {#related-docs}

- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
