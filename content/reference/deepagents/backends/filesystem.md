---
source: https://reference.langchain.com/python/deepagents/backends/filesystem
title: filesystem
kind: module
descriptionZh: 通过 FilesystemBackend 直接读取和写入文件系统。
qualifiedName: deepagents.backends.filesystem
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

通过 `FilesystemBackend` 直接读取和写入文件系统。

它按指定根目录或实际系统路径访问文件。虚拟路径模式提供路径约束，但不提供进程隔离；使用前请参阅类页的安全说明。

## 类 {#classes}

- <span id="member-BackendProtocol-0"></span>[`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)：可插拔文件后端的统一接口。
- <span id="member-ContextLine-1"></span>[`ContextLine`](https://reference.langchain.com/python/deepagents/backends/protocol/ContextLine)：匹配行周围的一行上下文。
- <span id="member-DeleteResult-2"></span>[`DeleteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/DeleteResult)：删除结果。
- <span id="member-EditResult-3"></span>[`EditResult`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult)：文本编辑结果。
- <span id="member-FileData-4"></span>[`FileData`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData)：包含内容和元数据的文件记录。
- <span id="member-FileDownloadResponse-5"></span>[`FileDownloadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse)：单个文件的下载响应。
- <span id="member-FileInfo-6"></span>[`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo)：目录列表项的文件或目录信息。
- <span id="member-FileUploadResponse-7"></span>[`FileUploadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse)：单个文件的上传响应。
- <span id="member-GlobResult-8"></span>[`GlobResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult)：glob 搜索结果。
- <span id="member-GrepMatch-9"></span>[`GrepMatch`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepMatch)：一次 grep 匹配。
- <span id="member-GrepResult-10"></span>[`GrepResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult)：grep 搜索结果。
- <span id="member-LsResult-11"></span>[`LsResult`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult)：目录列表结果。
- <span id="member-ReadResult-12"></span>[`ReadResult`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult)：文件读取结果。
- <span id="member-WriteResult-13"></span>[`WriteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult)：文件写入结果。
- <span id="member-InvalidGlobPatternError-14"></span>[`InvalidGlobPatternError`](https://reference.langchain.com/python/deepagents/backends/utils/InvalidGlobPatternError)：glob 匹配器拒绝给定的模式时使用的异常。
- <span id="member-FilesystemBackend-15"></span>[`FilesystemBackend`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend)：直接读写文件系统。

## 属性与常量 {#attributes}

- <span id="member-ASYNC_GREP_TIMEOUT-0"></span>[`ASYNC_GREP_TIMEOUT`](https://reference.langchain.com/python/deepagents/backends/protocol/ASYNC_GREP_TIMEOUT)：外层异步 grep 操作的等待秒数上限。
- <span id="member-DEFAULT_GREP_TIMEOUT-1"></span>[`DEFAULT_GREP_TIMEOUT`](https://reference.langchain.com/python/deepagents/backends/protocol/DEFAULT_GREP_TIMEOUT)：本地搜索等待 ripgrep 的秒数上限。
- <span id="member-FILE_NOT_FOUND-2"></span>[`FILE_NOT_FOUND`](https://reference.langchain.com/python/deepagents/backends/protocol/FILE_NOT_FOUND)：路径对应的普通文件不存在时使用的错误代码。
- <span id="member-INVALID_PATH-3"></span>[`INVALID_PATH`](https://reference.langchain.com/python/deepagents/backends/protocol/INVALID_PATH)：路径不符合要求时使用的错误代码。
- <span id="member-IS_DIRECTORY-4"></span>[`IS_DIRECTORY`](https://reference.langchain.com/python/deepagents/backends/protocol/IS_DIRECTORY)：路径是目录而操作需要文件时使用的错误代码。
- <span id="member-PERMISSION_DENIED-5"></span>[`PERMISSION_DENIED`](https://reference.langchain.com/python/deepagents/backends/protocol/PERMISSION_DENIED)：权限不足时使用的错误代码。
- <span id="member-FileOperationError-6"></span>[`FileOperationError`](https://reference.langchain.com/python/deepagents/backends/protocol/FileOperationError)：常见文件操作错误代码组成的字面值类型。
- <span id="member-MAX_VIDEO_INPUT_BYTES-7"></span>[`MAX_VIDEO_INPUT_BYTES`](https://reference.langchain.com/python/deepagents/backends/utils/MAX_VIDEO_INPUT_BYTES)：允许读取并供后续处理的视频数据字节数上限。
- <span id="member-logger-8"></span>[`logger`](https://reference.langchain.com/python/deepagents/backends/filesystem/logger)：此实现使用的日志记录器。

## 函数 {#functions}

- <span id="member-check_empty_content-0"></span>[`check_empty_content()`](https://reference.langchain.com/python/deepagents/backends/utils/check_empty_content)：检查文件是否为空或只含空白字符，必要时返回提示。
- <span id="member-compile_grep_include_glob-1"></span>[`compile_grep_include_glob()`](https://reference.langchain.com/python/deepagents/backends/utils/compile_grep_include_glob)：把限制 grep 搜索范围的 glob 模式编译为匹配器。
- <span id="member-perform_string_replacement-2"></span>[`perform_string_replacement()`](https://reference.langchain.com/python/deepagents/backends/utils/perform_string_replacement)：执行文本替换，并核对匹配次数。
- <span id="member-slice_read_response-3"></span>[`slice_read_response()`](https://reference.langchain.com/python/deepagents/backends/utils/slice_read_response)：截取指定行范围，返回不带额外格式的读取结果。
