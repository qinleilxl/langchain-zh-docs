---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream"
title: "log_stream"
qualifiedName: "langchain_core.tracers.log_stream"
descriptionZh: "以流的形式输出运行日志的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以流的形式输出运行日志的追踪器。

## 属性 {#properties}

- <span id="member-Input-0"></span>[`Input`](https://reference.langchain.com/python/langchain-core/runnables/utils/Input)：Runnable 输入的泛型类型变量。
- <span id="member-Output-1"></span>[`Output`](https://reference.langchain.com/python/langchain-core/runnables/utils/Output)：Runnable 输出的泛型类型变量。
- <span id="member-Run-2"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-T-3"></span>[`T`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/T)：泛型类型变量，表示输出迭代器产生的单个分块的类型。

## 函数 {#functions}

- <span id="member-dumps-0"></span>[`dumps`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)：将对象序列化为 JSON 字符串。
- <span id="member-load-1"></span>[`load`](https://reference.langchain.com/python/langchain-core/load/load/load)：由已解析的序列化对象还原内容。
- <span id="member-ensure_config-2"></span>[`ensure_config`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：补齐 Runnable 配置的默认字段。

## 类 {#classes}

- <span id="member-BaseCallbackManager-0"></span>[`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：回调管理器的基类。
- <span id="member-ChatGenerationChunk-1"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)：聊天模型的一段流式生成结果。
- <span id="member-GenerationChunk-2"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)：模型的一段流式文本生成结果。
- <span id="member-RunnableConfig-3"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：配置 Runnable 执行的字典类型。
- <span id="member-BaseTracer-4"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-Runnable-5"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理或流式执行的组件接口。
- <span id="member-LogEntry-6"></span>[`LogEntry`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogEntry)：运行日志中的一条子运行记录。
- <span id="member-RunState-7"></span>[`RunState`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState)：根运行的当前日志状态。
- <span id="member-RunLogPatch-8"></span>[`RunLogPatch`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch)：运行日志的增量补丁。
- <span id="member-RunLog-9"></span>[`RunLog`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog)：包含运行状态的日志。
- <span id="member-LogStreamCallbackHandler-10"></span>[`LogStreamCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler)：将运行日志以补丁形式写入流的追踪器。

## 相关接口：Runnable {#runnable-preview}

可在 `Runnable` 的完整参考中查看方法、组合与调试说明及其原始示例：

- <span id="key-methods"></span>[常用方法](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#key-methods)
- <span id="composition"></span>[组合](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#composition)
- <span id="standard-methods"></span>[调整行为](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#standard-methods)
- <span id="debugging-and-tracing"></span>[调试和追踪](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable#debugging-and-tracing)
