---
source: https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol
title: SandboxBackendProtocol
kind: protocol
descriptionZh: 扩展 BackendProtocol，增加 Shell 命令执行接口。
status: translated
qualifiedName: deepagents.backends.protocol.SandboxBackendProtocol
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L904
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

扩展 `BackendProtocol`，增加 Shell 命令执行能力。

面向运行在容器、虚拟机或远程主机等隔离环境中的后端。

提供执行 Shell 命令的 `execute()`、`aexecute()`，以及 `id` 属性。

`BaseSandbox` 是它的一个基类实现，通过委托给 `execute()` 实现继承的文件操作。

## 签名 {#signature}

```python
SandboxBackendProtocol()
```

## 继承 {#extends}

- `BackendProtocol`

## 属性 {#properties}

- <span id="member-id-0"></span>[`id: str`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol/id)

## 方法 {#methods}

- <span id="member-execute-0"></span>[`execute()`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol/execute)
- <span id="member-aexecute-1"></span>[`aexecute()`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol/aexecute)

## 继承的成员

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
