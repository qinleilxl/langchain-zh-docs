---
source: https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox
title: LangSmithSandbox
kind: class
descriptionZh: 把 LangSmith Sandbox 包装为 Deep Agents 沙箱后端。
status: translated
qualifiedName: deepagents.backends.langsmith.LangSmithSandbox
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/langsmith.py#L56
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

符合 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol) 的 LangSmith 沙箱实现。

## 签名 {#signature}

```python
LangSmithSandbox(
    self,
    sandbox: Sandbox,
)
```

## 参数 {#parameters}

### `sandbox` {#sandbox}

类型：`Sandbox`。必填。

要包装的 LangSmith Sandbox 实例。

## 继承 {#extends}

- `BaseSandbox`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    sandbox: Sandbox,
) -> None
```

| 名称 | 类型 |
|------|------|
| `sandbox` | `Sandbox` |

## 属性 {#properties}

- <span id="member-enable_capture_offload-0"></span>[`enable_capture_offload: bool`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/enable_capture_offload)
- <span id="member-id-1"></span>[`id: str`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/id)：返回 LangSmith 沙箱名称。

## 方法 {#methods}

- <span id="member-execute-0"></span>[`execute()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/execute)：在沙箱内执行 Shell 命令。
- <span id="member-aexecute-1"></span>[`aexecute()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/aexecute)：在沙箱内异步执行 Shell 命令。覆写协议默认实现（默认把阻塞的 `execute()` 放到工作线程）。`BaseSandbox` 的异步文件操作都通过 `aexecute`，因此用 SDK 的异步客户端可避免它们走同步传输。
- <span id="member-aclose-2"></span>[`aclose()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/aclose)：关闭已缓存的异步客户端连接池（如果已创建）。
- <span id="member-write-3"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/write)：使用 LangSmith SDK 写入内容，避免 `ARG_MAX` 限制。`BaseSandbox.write()` 会将全部内容放入 Shell 命令，内容很大时可能超限。此处使用 SDK 原生 `write()` 将内容放在 HTTP 请求体中，同时保留基类的存在性检查和父目录创建行为。
- <span id="member-read-4"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/read)：通过 LangSmith SDK 读取内容。基类通过 `execute()` 传输内容，处理大文件时可能卡住或超出传输限制。这里直接用 SDK 取字节，并在本地复现基类的分页规则。空文件会给出内容为空的提示；按扩展名判定为二进制、或无法作为 UTF-8 解码的文件会用 Base64 返回，受 `MAX_BINARY_BYTES` 限制。文本先将 `\r\n` 和单独的 `\r` 统一为 `\n`，再按 `\n` 切分，用 `offset` 和 `limit` 分页，重新用 `\n` 拼接。输出受 `MAX_OUTPUT_BYTES` 限制，超过时追加 `TRUNCATION_MSG`。负偏移量按文件起点处理，非正数行数返回空内容且不附带分页元数据。
- <span id="member-download_files-5"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/download_files)：从 LangSmith 沙箱下载多个文件。支持部分成功；单个文件下载失败不影响其他文件。
- <span id="member-upload_files-6"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox/upload_files)：上传多个文件到 LangSmith 沙箱。支持部分成功；单个文件上传失败不影响其他文件。

## 继承的成员

### `BaseSandbox`

- <span id="inherited-BaseSandbox-grep_exclude_dirs-0"></span>[`grep_exclude_dirs`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep_exclude_dirs)
- <span id="inherited-BaseSandbox-execute_with_offload-0"></span>[`execute_with_offload()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute_with_offload)
- <span id="inherited-BaseSandbox-aexecute_with_offload-1"></span>[`aexecute_with_offload()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aexecute_with_offload)
- <span id="inherited-BaseSandbox-ls-2"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/ls)
- <span id="inherited-BaseSandbox-als-3"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/als)
- <span id="inherited-BaseSandbox-aread-4"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aread)
- <span id="inherited-BaseSandbox-awrite-5"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/awrite)
- <span id="inherited-BaseSandbox-edit-6"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/edit)
- <span id="inherited-BaseSandbox-aedit-7"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aedit)
- <span id="inherited-BaseSandbox-delete-8"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/delete)
- <span id="inherited-BaseSandbox-grep-9"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep)
- <span id="inherited-BaseSandbox-agrep-10"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/agrep)
- <span id="inherited-BaseSandbox-glob-11"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/glob)
- <span id="inherited-BaseSandbox-aglob-12"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aglob)

### `BackendProtocol`

- <span id="inherited-BackendProtocol-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/ls)
- <span id="inherited-BackendProtocol-als-1"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)
- <span id="inherited-BackendProtocol-aread-2"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)
- <span id="inherited-BackendProtocol-grep-3"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/grep)
- <span id="inherited-BackendProtocol-agrep-4"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)
- <span id="inherited-BackendProtocol-glob-5"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/glob)
- <span id="inherited-BackendProtocol-aglob-6"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)
- <span id="inherited-BackendProtocol-awrite-7"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)
- <span id="inherited-BackendProtocol-edit-8"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/edit)
- <span id="inherited-BackendProtocol-aedit-9"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)
- <span id="inherited-BackendProtocol-delete-10"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/delete)
- <span id="inherited-BackendProtocol-adelete-11"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)
- <span id="inherited-BackendProtocol-aupload_files-12"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-adownload_files-13"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)

## 相关指南 {#related-docs}

- [浏览器操作](https://docs.langchain.com/oss/python/deepagents/browser-use)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [LangSmith 沙箱集成](https://docs.langchain.com/oss/python/integrations/sandboxes/langsmith)
