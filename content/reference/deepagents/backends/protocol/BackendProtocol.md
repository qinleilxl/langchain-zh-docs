---
source: https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol
title: BackendProtocol
kind: protocol
descriptionZh: 为可插拔文件后端提供统一接口。
status: translated
qualifiedName: deepagents.backends.protocol.BackendProtocol
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L404
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

可插拔记忆后端的统一接口。

后端可以将文件存放在智能体状态、文件系统、数据库等位置，并采用同一套文件操作接口。

`grep`、`glob`、`ls`、`read` 等文件操作定义在这个基础接口上，而非只放在 `SandboxBackendProtocol`，因为并非所有后端都提供 Shell。`StateBackend` 和 `StoreBackend` 将文件放在内存状态或远程存储中，没有可供执行命令的进程；它们用纯 Python 实现 `grep` 和 `glob`，也不提供 `execute`。

即使后端支持 Shell，这些工具也不只是 `execute` 的快捷方式。它们只允许按字面量匹配（不支持正则），返回结构化的 `GrepResult` 或 `GlobResult`，支持通过 `max_count` 截断，并遵循文件系统权限规则。直接用 `execute` 调用 Shell 中的 `grep` 或 `find` 不具备这些特性。因此，在提示词中只应推荐已经注册的工具，不应假定 Shell 是可用的后备方案。

文件数据都以如下结构的字典表示：

```python
{
    "content": str,  # Text content (utf-8) or base64-encoded binary
    "encoding": str,  # "utf-8" for text, "base64" for binary data
    "created_at": str,  # ISO format timestamp
    "modified_at": str,  # ISO format timestamp
}
```

## 签名 {#signature}

```python
BackendProtocol()
```

## 继承 {#extends}

- `abc.ABC`

## 方法 {#methods}

- <span id="member-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/ls)：列出目录内的所有文件及其元数据。
- <span id="member-als-1"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)：`ls()` 的异步版本。
- <span id="member-read-2"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/read)：读取指定行范围内的文件内容。实现不得在退化的读取窗口上抛错：负偏移量从第一行读取，非正数行数返回空内容且不设置任何分页字段。在 Python 中切片的实现可用 `deepagents.backends.utils.normalize_read_bounds` 约束这两个参数。返回可加行号的文本时必须设置 `start_line`。未设置时，中间件会用 `offset` 推算行号；只有实际经过后端切片的窗口才会得到正确的、从 1 开始的行号。
- <span id="member-aread-3"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)：`read()` 的异步版本。
- <span id="member-grep-4"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/grep)：在文件中查找按字面量匹配的文本。
- <span id="member-agrep-5"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)：`grep()` 的异步版本。为同步调用加上异步超时作为保护。超时限制调用方等待的时间，但不会停止 `asyncio.to_thread` 启动的工作线程。具体实现支持时会传递 `max_count`，由实现限制数量；否则先搜索再截断。最终始终通过 `_apply_grep_max_count` 处理结果，未超过限制时保持不变。
- <span id="member-glob-6"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/glob)：使用各后端共享的 glob 规则，行为与 grep 的 include-glob 对齐，并非传统 Shell 的非递归 glob。不含 `/` 的模式在搜索路径下任意深度匹配文件名，例如 `*.py` 匹配 `src/app/main.py`。含 `/` 的模式相对于搜索根目录匹配，支持 `**`，例如 `src/**/*.py`。开头的 `/` 把模式锚定到搜索根，例如 `/*.py` 匹配 `top.py`，但不匹配 `src/app/main.py`。点号开头的名称要求相应模式段也以点号开头。`**` 不进入以点开头的目录，因此 `*.yml` 匹配 `.github/workflows/ci.yml`，而 `**/*.yml` 不匹配。`.env` 匹配同名文件，`*` 则不匹配。只返回常规文件，不匹配目录。
- <span id="member-aglob-7"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)：`glob()` 的异步版本。
- <span id="member-write-8"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/write)：将内容写入文件；文件不存在时创建，存在时覆盖。
- <span id="member-awrite-9"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)：`write()` 的异步版本。
- <span id="member-edit-10"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/edit)：在已有文件中进行精确的字符串替换。
- <span id="member-aedit-11"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)：`edit()` 的异步版本。
- <span id="member-delete-12"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/delete)：删除路径及其下的所有内容。此方法可选；未实现的后端继承抛出 `NotImplementedError` 的默认实现。混用后端时可先检查 `supports_delete`，或捕获该异常。对 `FilesystemBackend` 等分层后端，递归删除目录及其内容；对键值后端，删除指定键和以 `file_path + "/"` 开头的全部键。
- <span id="member-adelete-13"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)：`delete()` 的异步版本。
- <span id="member-upload_files-14"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/upload_files)：上传多个文件至沙箱。开发者既可直接调用，也可通过自定义工具暴露给大模型。
- <span id="member-aupload_files-15"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)：`upload_files()` 的异步版本。
- <span id="member-download_files-16"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/download_files)：从沙箱下载多个文件。开发者既可直接调用，也可通过自定义工具暴露给大模型。
- <span id="member-adownload_files-17"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)：`download_files()` 的异步版本。

## 相关指南 {#related-docs}

- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
