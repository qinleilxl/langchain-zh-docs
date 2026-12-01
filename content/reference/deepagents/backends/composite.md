---
source: https://reference.langchain.com/python/deepagents/backends/composite
title: composite
kind: module
descriptionZh: 根据路径前缀将文件操作交给不同的后端。
qualifiedName: deepagents.backends.composite
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

根据路径前缀将文件操作交给不同的后端。

适合需要为不同路径采用不同存储策略的场景，例如把临时文件放在智能体状态中，把需要长期留存的记忆放在持久化存储中。

## 类 {#classes}

- <span id="member-BackendProtocol-0"></span>[`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)：可插拔文件后端的统一接口。
- <span id="member-DeleteResult-1"></span>[`DeleteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/DeleteResult)：删除结果。
- <span id="member-EditResult-2"></span>[`EditResult`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult)：文本编辑结果。
- <span id="member-ExecuteResponse-3"></span>[`ExecuteResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse)：命令执行结果。
- <span id="member-FileDownloadResponse-4"></span>[`FileDownloadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse)：单个文件的下载响应。
- <span id="member-FileInfo-5"></span>[`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo)：目录列表项的文件或目录信息。
- <span id="member-FileUploadResponse-6"></span>[`FileUploadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse)：单个文件的上传响应。
- <span id="member-GlobResult-7"></span>[`GlobResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult)：glob 搜索结果。
- <span id="member-GrepMatch-8"></span>[`GrepMatch`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch)：一次 grep 匹配。
- <span id="member-GrepResult-9"></span>[`GrepResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult)：grep 搜索结果。
- <span id="member-LsResult-10"></span>[`LsResult`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult)：目录列表结果。
- <span id="member-ReadResult-11"></span>[`ReadResult`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult)：文件读取结果。
- <span id="member-SandboxBackendProtocol-12"></span>[`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)：在文件后端协议上增加命令执行。
- <span id="member-WriteResult-13"></span>[`WriteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult)：文件写入结果。
- <span id="member-StateBackend-14"></span>[`StateBackend`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend)：把文件放在对话线程的状态中。
- <span id="member-CompositeBackend-15"></span>[`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend)：按路径前缀分派文件操作。

## 类型别名 {#type-aliases}

- <span id="member-GlobBackendResult-0"></span>[`GlobBackendResult`](https://reference.langchain.com/python/deepagents/backends/composite/GlobBackendResult)：组合后端合并 glob 结果时接受的结果类型，也兼容较旧的列表形式。

## 属性与常量 {#attributes}

- <span id="member-GlobTruncationReason-0"></span>[`GlobTruncationReason`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobTruncationReason)：glob 结果不完整的原因，可区分时间预算、无法读取的路径和传输问题。

## 函数 {#functions}

- <span id="member-execute_accepts_timeout-0"></span>[`execute_accepts_timeout()`](https://reference.langchain.com/python/deepagents/backends/protocol/execute_accepts_timeout)：判断后端的 `execute()` 是否支持 `timeout` 关键字参数。
