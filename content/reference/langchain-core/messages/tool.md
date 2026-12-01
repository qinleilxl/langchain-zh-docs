---
source: https://reference.langchain.com/python/langchain-core/messages/tool
title: tool
kind: module
descriptionZh: 定义用于表达工具调用及其执行结果的消息类型，并提供解析和创建工具调用的函数。
qualifiedName: langchain_core.messages.tool
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义用于表达工具调用及其执行结果的消息类型，并提供解析和创建工具调用的函数。

## 函数 {#functions}

- <span id="member-merge_content-0"></span>[`merge_content()`](https://reference.langchain.com/python/langchain-core/messages/base/merge_content)
- <span id="member-merge_dicts-1"></span>[`merge_dicts()`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_dicts)
- <span id="member-merge_obj-2"></span>[`merge_obj()`](https://reference.langchain.com/python/langchain-core/utils/_merge/merge_obj)
- <span id="member-tool_call-3"></span>[`tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/tool_call)
- <span id="member-tool_call_chunk-4"></span>[`tool_call_chunk()`](https://reference.langchain.com/python/langchain-core/messages/tool/tool_call_chunk)
- <span id="member-invalid_tool_call-5"></span>[`invalid_tool_call()`](https://reference.langchain.com/python/langchain-core/messages/tool/invalid_tool_call)
- <span id="member-default_tool_parser-6"></span>[`default_tool_parser()`](https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_parser)
- <span id="member-default_tool_chunk_parser-7"></span>[`default_tool_chunk_parser()`](https://reference.langchain.com/python/langchain-core/messages/tool/default_tool_chunk_parser)

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- <span id="member-BaseMessageChunk-1"></span>[`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)
- <span id="member-InvalidToolCall-2"></span>[`InvalidToolCall`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall)
- <span id="member-ToolOutputMixin-3"></span>[`ToolOutputMixin`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolOutputMixin)
- <span id="member-ToolMessage-4"></span>[`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)
- <span id="member-ToolMessageChunk-5"></span>[`ToolMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessageChunk)
- <span id="member-ToolCall-6"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-ToolCallChunk-7"></span>[`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)

## 子模块 {#modules}

- <span id="member-types-0"></span>[`types`](https://reference.langchain.com/python/langchain-core/messages/content)

## 相关指南 {#related-docs}

- [添加自定义搜索工具、记忆和计划](https://docs.langchain.com/langsmith/managed-deep-agents-tutorial)
- [为 Managed Deep Agents 添加沙盒](https://docs.langchain.com/langsmith/managed-deep-agents-sandboxes)
- [为 Managed Deep Agents 添加自定义工具](https://docs.langchain.com/langsmith/managed-deep-agents-tools)
- [为 Managed Deep Agents 添加计划](https://docs.langchain.com/langsmith/managed-deep-agents-schedules)
- [智能体评估](https://docs.langchain.com/oss/python/langchain/test/evals)
