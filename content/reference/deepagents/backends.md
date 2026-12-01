---
source: https://reference.langchain.com/python/deepagents/backends
title: 后端
kind: module
descriptionZh: 选择文件存储后端，以及需要的持久化和隔离方式。
status: translated
version: 0.7.38
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

## 概览 {#section-overview}

后端决定 Deep Agents 如何存储文件和管理状态。请根据持久化和隔离要求选择后端。

有关如何选择和配置后端的详细说明，请参阅[后端指南](https://docs.langchain.com/oss/python/deepagents/backends)。

## 类 {#section-classes}

- [`StateBackend`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend)：将文件临时存放在智能体状态中。借助 LangGraph 的状态和检查点机制，文件可在同一对话线程中保留，但不跨线程共享。
- [`StoreBackend`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend)：使用 LangGraph 的 `BaseStore` 持久化文件。文件按命名空间组织，可跨对话线程保留。
- [`FilesystemBackend`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend)：使用实际的文件系统路径直接读写文件，相对路径按当前工作目录解析。
- [`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend)：按路径前缀将文件操作路由到对应后端。优先匹配最长前缀；没有匹配时使用默认后端。
- [`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox)：以 `execute()` 为核心抽象方法的沙箱基类，给协议方法提供默认实现。列目录、grep 和 glob 等操作调用 Shell。
- [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)：在 `BackendProtocol` 上增加 Shell 执行能力，用于容器、虚拟机和远程主机等隔离环境。提供 `execute()` 和 `aexecute()`。
- [`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)：可插拔记忆后端的统一接口。不同后端可将文件存放在状态、文件系统或数据库等位置，用相同的接口执行文件操作。
- [`InvalidGlobPatternError`](https://reference.langchain.com/python/deepagents/backends/utils/InvalidGlobPatternError)：共享匹配器无法编译给定的 glob 模式。继承 `ValueError`，所以现有的 `except ValueError` 仍生效，也可单独捕获此异常来区分模式错误。

## 函数 {#section-functions}

- [`compile_grep_include_glob`](https://reference.langchain.com/python/deepagents/backends/utils/compile_grep_include_glob)：把 grep 用来限定搜索范围的 glob 编译成具有类似 ripgrep 语义的匹配器。各后端共享这一行为，使相同的 `grep(..., glob=...)` 调用具有一致的匹配规则。
- [`sanitize_tool_call_id`](https://reference.langchain.com/python/deepagents/backends/utils/sanitize_tool_call_id)：把工具调用 ID 转换成长度受限、可安全用于路径的部分。
- [`format_content_with_line_numbers`](https://reference.langchain.com/python/deepagents/backends/utils/format_content_with_line_numbers)：为文件内容加行号。超过 `MAX_LINE_LENGTH` 的行使用续行标记拆分（如 `5.1`、`5.2`）；行号标记与原文之间隔两个空格。
- [`check_empty_content`](https://reference.langchain.com/python/deepagents/backends/utils/check_empty_content)：检查内容是否为空，并返回相应的警告消息。
- [`file_data_to_string`](https://reference.langchain.com/python/deepagents/backends/utils/file_data_to_string)：将当前或旧格式持久化的文件内容转换为字符串。
- [`create_file_data`](https://reference.langchain.com/python/deepagents/backends/utils/create_file_data)：创建带有时间戳的 `FileData` 对象。
- [`update_file_data`](https://reference.langchain.com/python/deepagents/backends/utils/update_file_data)：替换 `FileData` 中的内容，保留原有创建时间戳。
- [`normalize_read_bounds`](https://reference.langchain.com/python/deepagents/backends/utils/normalize_read_bounds)：把读取窗口的偏移和行数限制为非负值，处理模型传入 `offset=-1` 或 `limit=0` 等边界情况。
- [`slice_read_response`](https://reference.langchain.com/python/deepagents/backends/utils/slice_read_response)：取出指定行范围内未经格式化的文件数据。返回的 `ReadResult.file_data` 保留原始窗口，行号则由下游中间件添加。
- [`perform_string_replacement`](https://reference.langchain.com/python/deepagents/backends/utils/perform_string_replacement)：执行字符串替换，并验证匹配次数。
- [`truncate_if_too_long`](https://reference.langchain.com/python/deepagents/backends/utils/truncate_if_too_long)：结果超过词元上限时截断列表或字符串；按每词元约 4 个字符估算。
- [`to_posix_path`](https://reference.langchain.com/python/deepagents/backends/utils/to_posix_path)：将 Windows 原生路径中的反斜杠统一为正斜杠，供 `PurePosixPath` 使用；该类型本来会把反斜杠理解成字面字符。
- [`validate_path`](https://reference.langchain.com/python/deepagents/backends/utils/validate_path)：校验并规范化文件路径，防止目录穿越，并统一使用正斜杠。
- [`grep_matches_from_files`](https://reference.langchain.com/python/deepagents/backends/utils/grep_matches_from_files)：在内存文件映射中按字面量搜索（不支持正则表达式）。成功时返回结构化的 `GrepResult`；设置 `max_count` 可限制匹配条数。
- [`build_grep_results_dict`](https://reference.langchain.com/python/deepagents/backends/utils/build_grep_results_dict)：按旧版格式化器所用的字典结构，对结构化匹配结果分组。
- [`format_grep_matches`](https://reference.langchain.com/python/deepagents/backends/utils/format_grep_matches)：使用现有的格式化逻辑呈现结构化 grep 匹配结果。
- [`regex_literal_hint`](https://reference.langchain.com/python/deepagents/backends/utils/regex_literal_hint)：当模式看起来像不受支持的正则表达式时返回提示。grep 按字面量搜索；调用方在没有匹配项时才检查这个提示。

## 常量 {#section-constants}

- [`logger`](https://reference.langchain.com/python/deepagents/backends/utils/logger)
- [`EMPTY_CONTENT_WARNING`](https://reference.langchain.com/python/deepagents/backends/utils/EMPTY_CONTENT_WARNING)
- [`EMPTY_OLD_STRING_ERROR`](https://reference.langchain.com/python/deepagents/backends/utils/EMPTY_OLD_STRING_ERROR)
- [`MAX_VIDEO_INPUT_BYTES`](https://reference.langchain.com/python/deepagents/backends/utils/MAX_VIDEO_INPUT_BYTES)：`read_file` 提取视频帧时接收的原始视频数据最大字节数。
- [`TRUNCATION_MARKER_TEMPLATE`](https://reference.langchain.com/python/deepagents/backends/utils/TRUNCATION_MARKER_TEMPLATE)：在保留首尾的预览中代替中间省略行的标记。消息移出上下文和沙箱捕获输出的实现共用此模板。
- [`FileType`](https://reference.langchain.com/python/deepagents/backends/utils/FileType)：根据文件扩展名划分的文件类型。
- [`MAX_LINE_LENGTH`](https://reference.langchain.com/python/deepagents/backends/utils/MAX_LINE_LENGTH)
- [`TOOL_RESULT_TOKEN_LIMIT`](https://reference.langchain.com/python/deepagents/backends/utils/TOOL_RESULT_TOKEN_LIMIT)
- [`TRUNCATION_GUIDANCE`](https://reference.langchain.com/python/deepagents/backends/utils/TRUNCATION_GUIDANCE)
- [`FileInfo`](https://reference.langchain.com/python/deepagents/backends/utils/FileInfo)
- [`GrepMatch`](https://reference.langchain.com/python/deepagents/backends/utils/GrepMatch)
