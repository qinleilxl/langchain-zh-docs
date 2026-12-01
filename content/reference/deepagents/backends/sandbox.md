---
source: https://reference.langchain.com/python/deepagents/backends/sandbox
title: sandbox
kind: module
descriptionZh: 提供沙箱后端的基础实现。
qualifiedName: deepagents.backends.sandbox
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

提供沙箱后端的基础实现。

[`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox) 实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)。列目录、grep、glob 和读取通过 `execute()` 在沙箱内执行；写入通过 `upload_files()` 转移内容。编辑操作在沙箱内完成：小段新旧文本（不超过限制 `_EDIT_INLINE_MAX_BYTES`）直接交给执行脚本，较大的文本先作为临时文件上传。

具体子类须实现 `execute()`、`upload_files()`、`download_files()` 和 `id`，而基类用这些能力提供其余辅助操作。辅助方法沿用子类的执行信任边界，不额外提供安全隔离。

## 类 {#classes}

- <span id="member-DeleteResult-0"></span>[`DeleteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/DeleteResult)：删除结果。
- <span id="member-EditResult-1"></span>[`EditResult`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult)：文本编辑结果。
- <span id="member-ExecuteOffloadResult-2"></span>[`ExecuteOffloadResult`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteOffloadResult)：附带输出留存状态和预览的命令执行结果。
- <span id="member-ExecuteResponse-3"></span>[`ExecuteResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteResponse)：命令执行结果。
- <span id="member-FileData-4"></span>[`FileData`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData)：包含内容和元数据的文件记录。
- <span id="member-FileDownloadResponse-5"></span>[`FileDownloadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse)：单个文件的下载响应。
- <span id="member-FileInfo-6"></span>[`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo)：目录列表项的文件或目录信息。
- <span id="member-FileUploadResponse-7"></span>[`FileUploadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse)：单个文件的上传响应。
- <span id="member-GlobResult-8"></span>[`GlobResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult)：glob 搜索结果。
- <span id="member-GrepMatch-9"></span>[`GrepMatch`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch)：一次 grep 匹配。
- <span id="member-GrepResult-10"></span>[`GrepResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult)：grep 搜索结果。
- <span id="member-LsResult-11"></span>[`LsResult`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult)：目录列表结果。
- <span id="member-ReadResult-12"></span>[`ReadResult`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult)：文件读取结果。
- <span id="member-SandboxBackendProtocol-13"></span>[`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)：在文件后端协议上增加命令执行。
- <span id="member-WriteResult-14"></span>[`WriteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult)：文件写入结果。
- <span id="member-BaseSandbox-15"></span>[`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox)：基于沙箱执行能力的文件后端基类。

## 属性与常量 {#attributes}

- <span id="member-ASYNC_GLOB_TIMEOUT-0"></span>[`ASYNC_GLOB_TIMEOUT`](https://reference.langchain.com/python/deepagents/backends/protocol/ASYNC_GLOB_TIMEOUT)：等待沙箱 glob 整个异步往返的秒数上限。
- <span id="member-ASYNC_GREP_TIMEOUT-1"></span>[`ASYNC_GREP_TIMEOUT`](https://reference.langchain.com/python/deepagents/backends/protocol/ASYNC_GREP_TIMEOUT)：外层异步 grep 操作的等待秒数上限。
- <span id="member-GlobTruncationReason-2"></span>[`GlobTruncationReason`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobTruncationReason)：glob 结果不完整的原因，可区分时间预算、无法读取的路径和传输问题。
- <span id="member-EMPTY_OLD_STRING_ERROR-3"></span>[`EMPTY_OLD_STRING_ERROR`](https://reference.langchain.com/python/deepagents/backends/utils/EMPTY_OLD_STRING_ERROR)：要求传入非空待替换字符串时使用的错误信息。
- <span id="member-TRUNCATION_MARKER_TEMPLATE-4"></span>[`TRUNCATION_MARKER_TEMPLATE`](https://reference.langchain.com/python/deepagents/backends/utils/TRUNCATION_MARKER_TEMPLATE)：预览中代表被省略行的标记模板。
- <span id="member-logger-5"></span>[`logger`](https://reference.langchain.com/python/deepagents/backends/sandbox/logger)：此实现使用的日志记录器。
- <span id="member-MAX_BINARY_BYTES-6"></span>[`MAX_BINARY_BYTES`](https://reference.langchain.com/python/deepagents/backends/sandbox/MAX_BINARY_BYTES)：读取沙箱二进制文件并以 Base64 返回时的文件字节数上限。
- <span id="member-MAX_OUTPUT_BYTES-7"></span>[`MAX_OUTPUT_BYTES`](https://reference.langchain.com/python/deepagents/backends/sandbox/MAX_OUTPUT_BYTES)：沙箱读取文本的输出字节数上限。
- <span id="member-TRUNCATION_MSG-8"></span>[`TRUNCATION_MSG`](https://reference.langchain.com/python/deepagents/backends/sandbox/TRUNCATION_MSG)：沙箱读取内容达到字节数上限时附带的截断提示。

## 函数 {#functions}

- <span id="member-execute_accepts_timeout-0"></span>[`execute_accepts_timeout()`](https://reference.langchain.com/python/deepagents/backends/protocol/execute_accepts_timeout)：判断后端的 `execute()` 是否支持 `timeout` 关键字参数。
- <span id="member-normalize_read_bounds-1"></span>[`normalize_read_bounds()`](https://reference.langchain.com/python/deepagents/backends/utils/normalize_read_bounds)：将行偏移量和读取行数的下限设为 0。
