---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox
title: BaseSandbox
kind: class
descriptionZh: 以 execute() 为核心抽象方法的沙箱基类。
status: translated
qualifiedName: deepagents.backends.sandbox.BaseSandbox
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1587
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

以 `execute()` 为核心抽象方法的沙箱基类。

此类为协议中的方法提供默认实现。文件列表、grep 和 glob 通过 `execute()` 运行 Shell 命令。读取借助 `execute()` 调用服务端 Python 脚本，支持分页访问。写入通过 `upload_files()` 传输内容。编辑较少数据时运行服务端脚本；数据较多时，将新旧字符串上传为临时文件，再在服务端进行替换。

> **说明：** `BaseSandbox` 不会缩小或划分 `execute()` 的信任边界。辅助方法建立在子类提供的命令执行能力之上，假定可以使用 `BaseSandbox` 的调用方已拥有该后端开放的 Shell 执行权限。

子类必须实现 `execute()`、`upload_files()`、`download_files()` 和 `id` 属性。

## 签名 {#signature}

```python
BaseSandbox()
```

## 继承 {#extends}

- `SandboxBackendProtocol`
- `ABC`

## 属性 {#properties}

- <span id="member-grep_exclude_dirs-0"></span>[`grep_exclude_dirs: tuple[str, ...]`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep_exclude_dirs)
- <span id="member-enable_capture_offload-1"></span>[`enable_capture_offload: bool`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/enable_capture_offload)
- <span id="member-id-2"></span>[`id: str`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/id)

## 方法 {#methods}

- <span id="member-execute-0"></span>[`execute()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute)
- <span id="member-execute_with_offload-1"></span>[`execute_with_offload()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute_with_offload)
- <span id="member-aexecute_with_offload-2"></span>[`aexecute_with_offload()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aexecute_with_offload)
- <span id="member-ls-3"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/ls)
- <span id="member-als-4"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/als)
- <span id="member-read-5"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/read)
- <span id="member-aread-6"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aread)
- <span id="member-write-7"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/write)
- <span id="member-awrite-8"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/awrite)
- <span id="member-edit-9"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/edit)
- <span id="member-aedit-10"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aedit)
- <span id="member-delete-11"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/delete)
- <span id="member-grep-12"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep)
- <span id="member-agrep-13"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/agrep)
- <span id="member-glob-14"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/glob)
- <span id="member-aglob-15"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aglob)
- <span id="member-upload_files-16"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/upload_files)
- <span id="member-download_files-17"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/download_files)

## 继承的成员

### `SandboxBackendProtocol`

- <span id="inherited-SandboxBackendProtocol-aexecute-0"></span>[`aexecute()`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol/aexecute)

### `BackendProtocol`

- <span id="inherited-BackendProtocol-adelete-0"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)
- <span id="inherited-BackendProtocol-aupload_files-1"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-adownload_files-2"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)
