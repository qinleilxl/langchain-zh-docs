---
source: https://reference.langchain.com/python/deepagents/backends/store
title: store
kind: module
descriptionZh: 通过 StoreBackend 适配 LangGraph 的 BaseStore，实现可以跨对话线程使用的持久化文件存储。
qualifiedName: deepagents.backends.store
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

通过 `StoreBackend` 适配 LangGraph 的 `BaseStore`，实现可以跨对话线程使用的持久化文件存储。

文件由命名空间分组；用 `NamespaceFactory` 根据运行时上下文选择命名空间。

## 类 {#classes}

- <span id="member-BackendProtocol-0"></span>[`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)：可插拔文件后端的统一接口。
- <span id="member-DeleteResult-1"></span>[`DeleteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/DeleteResult)：删除结果。
- <span id="member-EditResult-2"></span>[`EditResult`](https://reference.langchain.com/python/deepagents/backends/protocol/EditResult)：文本编辑结果。
- <span id="member-FileData-3"></span>[`FileData`](https://reference.langchain.com/python/deepagents/backends/protocol/FileData)：包含内容和元数据的文件记录。
- <span id="member-FileDownloadResponse-4"></span>[`FileDownloadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileDownloadResponse)：单个文件的下载响应。
- <span id="member-FileInfo-5"></span>[`FileInfo`](https://reference.langchain.com/python/deepagents/backends/protocol/FileInfo)：目录列表项的文件或目录信息。
- <span id="member-FileUploadResponse-6"></span>[`FileUploadResponse`](https://reference.langchain.com/python/deepagents/backends/protocol/FileUploadResponse)：单个文件的上传响应。
- <span id="member-GlobResult-7"></span>[`GlobResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GlobResult)：glob 搜索结果。
- <span id="member-GrepResult-8"></span>[`GrepResult`](https://reference.langchain.com/python/deepagents/backends/protocol/GrepResult)：grep 搜索结果。
- <span id="member-LsResult-9"></span>[`LsResult`](https://reference.langchain.com/python/deepagents/backends/protocol/LsResult)：目录列表结果。
- <span id="member-ReadResult-10"></span>[`ReadResult`](https://reference.langchain.com/python/deepagents/backends/protocol/ReadResult)：文件读取结果。
- <span id="member-WriteResult-11"></span>[`WriteResult`](https://reference.langchain.com/python/deepagents/backends/protocol/WriteResult)：文件写入结果。
- <span id="member-InvalidGlobPatternError-12"></span>[`InvalidGlobPatternError`](https://reference.langchain.com/python/deepagents/backends/utils/InvalidGlobPatternError)：glob 匹配器拒绝给定的模式时使用的异常。
- <span id="member-StoreBackend-13"></span>[`StoreBackend`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend)：跨对话线程持久化文件。

## 属性与常量 {#attributes}

- <span id="member-NamespaceFactory-0"></span>[`NamespaceFactory`](https://reference.langchain.com/python/deepagents/backends/store/NamespaceFactory)：根据 LangGraph 运行时上下文生成命名空间元组的可调用类型。

## 函数 {#functions}

- <span id="member-create_file_data-0"></span>[`create_file_data()`](https://reference.langchain.com/python/deepagents/backends/utils/create_file_data)：创建附有时间戳的文件数据。
- <span id="member-file_data_to_string-1"></span>[`file_data_to_string()`](https://reference.langchain.com/python/deepagents/backends/utils/file_data_to_string)：把持久化的文件数据转换为字符串。
- <span id="member-grep_matches_from_files-2"></span>[`grep_matches_from_files()`](https://reference.langchain.com/python/deepagents/backends/utils/grep_matches_from_files)：在内存文件映射中查找字面文本。
- <span id="member-perform_string_replacement-3"></span>[`perform_string_replacement()`](https://reference.langchain.com/python/deepagents/backends/utils/perform_string_replacement)：执行文本替换，并核对匹配次数。
- <span id="member-slice_read_response-4"></span>[`slice_read_response()`](https://reference.langchain.com/python/deepagents/backends/utils/slice_read_response)：截取指定行范围，返回不带额外格式的读取结果。
- <span id="member-update_file_data-5"></span>[`update_file_data()`](https://reference.langchain.com/python/deepagents/backends/utils/update_file_data)：更新文件数据，保留创建时间戳。
