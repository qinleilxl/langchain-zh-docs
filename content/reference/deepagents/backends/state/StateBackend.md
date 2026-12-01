---
source: https://reference.langchain.com/python/deepagents/backends/state/StateBackend
title: StateBackend
kind: class
descriptionZh: 将文件临时存储在智能体状态中。
status: translated
qualifiedName: deepagents.backends.state.StateBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/state.py#L38
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

将文件临时存储在智能体状态中的后端。

它使用 LangGraph 的状态管理和检查点机制。文件在同一对话线程中保留，但不会跨线程共享。智能体每执行一步，框架都会自动为状态保存检查点。

读取和写入经由 LangGraph 的 `CONFIG_KEY_READ` 和 `CONFIG_KEY_SEND`，从而将状态更新作为通道写入应用到状态键 `files`。

## 签名 {#signature}

```python
StateBackend(
    self,
)
```

## 继承 {#extends}

- `BackendProtocol`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
) -> None
```

## 方法 {#methods}

- <span id="member-__init__-0"></span>[`__init__()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/__init__)
- <span id="member-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/ls)
- <span id="member-read-1"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/read)
- <span id="member-write-2"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/write)
- <span id="member-edit-3"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/edit)
- <span id="member-delete-4"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/delete)
- <span id="member-grep-5"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/grep)
- <span id="member-glob-6"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/glob)
- <span id="member-upload_files-7"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/upload_files)
- <span id="member-download_files-8"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend/download_files)

## 继承的成员

### `BackendProtocol`

- <span id="inherited-BackendProtocol-als-0"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)
- <span id="inherited-BackendProtocol-aread-1"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)
- <span id="inherited-BackendProtocol-agrep-2"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)
- <span id="inherited-BackendProtocol-aglob-3"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)
- <span id="inherited-BackendProtocol-awrite-4"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)
- <span id="inherited-BackendProtocol-aedit-5"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)
- <span id="inherited-BackendProtocol-adelete-6"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)
- <span id="inherited-BackendProtocol-aupload_files-7"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-adownload_files-8"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)

## 相关指南 {#related-docs}

- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
- [自定义 Deep Agents](https://docs.langchain.com/oss/python/deepagents/customization)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [记忆](https://docs.langchain.com/oss/python/deepagents/memory)
- [内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
