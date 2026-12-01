---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain"
title: "langchain"
qualifiedName: "langchain_core.tracers.langchain"
descriptionZh: "将运行记录发送到 LangSmith 的追踪器实现。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将运行记录发送到 LangSmith 的追踪器实现。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/tracers/langchain/logger)：本模块的 Python 日志记录器，用于报告运行记录的发送或更新错误。
- <span id="member-OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS-2"></span>[`OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS`](https://reference.langchain.com/python/langchain-core/tracers/langchain/OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS)：允许覆盖的 LangSmith 专用追踪元数据键列表。

## 函数 {#functions}

- <span id="member-get_runtime_environment-0"></span>[`get_runtime_environment`](https://reference.langchain.com/python/langchain-core/env/get_runtime_environment)：获取运行时环境信息。
- <span id="member-dumpd-1"></span>[`dumpd`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：将对象序列化为 Python 字典。
- <span id="member-add_usage-2"></span>[`add_usage`](https://reference.langchain.com/python/langchain-core/messages/ai/add_usage)：合并 token 用量元数据。
- <span id="member-run_construct-3"></span>[`run_construct`](https://reference.langchain.com/python/langchain-core/tracers/_compat/run_construct)：构造运行对象的兼容辅助函数。
- <span id="member-run_to_dict-4"></span>[`run_to_dict`](https://reference.langchain.com/python/langchain-core/tracers/_compat/run_to_dict)：将运行对象转换成字典的兼容辅助函数。
- <span id="member-log_error_once-5"></span>[`log_error_once`](https://reference.langchain.com/python/langchain-core/tracers/langchain/log_error_once)：每种错误只记录一次。
- <span id="member-wait_for_all_tracers-6"></span>[`wait_for_all_tracers`](https://reference.langchain.com/python/langchain-core/tracers/langchain/wait_for_all_tracers)：等待追踪器完成待发送的记录。
- <span id="member-get_client-7"></span>[`get_client`](https://reference.langchain.com/python/langchain-core/tracers/langchain/get_client)：获取缓存的 LangSmith 客户端。

## 类 {#classes}

- <span id="member-UsageMetadata-0"></span>[`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)：模型调用的 token 用量元数据。
- <span id="member-BaseTracer-1"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-BaseMessage-2"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的基类。
- <span id="member-ChatGenerationChunk-3"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型的一段流式生成结果。
- <span id="member-GenerationChunk-4"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：模型的一段流式文本生成结果。
- <span id="member-LangChainTracer-5"></span>[`LangChainTracer`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer)：将运行记录发送到 LangSmith 的追踪器。
