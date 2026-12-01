---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/langchain_core"
title: "langchain_core"
qualifiedName: "langchain_core"
descriptionZh: "定义 LangChain 生态系统的基础抽象。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

这个顶层 Python 模块对应发行包 `langchain-core`。包内定义了聊天模型、大语言模型、向量存储和检索器等核心组件的接口，还提供统一的组件调用协议（Runnable）和组合语法。包内不内置第三方集成，因此依赖较少。

## 属性 {#attributes}

### `VERSION` {#member-VERSION-0}

[`VERSION`](https://reference.langchain.com/python/langchain-core/version/VERSION)：存放当前 LangChain Core 版本号的字符串。

## 函数 {#functions}

### `surface_langchain_beta_warnings` {#member-surface_langchain_beta_warnings-0}

[`surface_langchain_beta_warnings`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/surface_langchain_beta_warnings)：恢复显示 LangChain 的测试版功能警告。

### `surface_langchain_deprecation_warnings` {#member-surface_langchain_deprecation_warnings-1}

[`surface_langchain_deprecation_warnings`](https://reference.langchain.com/python/langchain-core/_api/deprecation/surface_langchain_deprecation_warnings)：恢复显示 LangChain 的弃用警告。

## 子模块 {#modules}

### `chat_history` {#member-chat_history-0}

[`chat_history`](https://reference.langchain.com/python/langchain-core/chat_history)：记录聊天中的消息往来。

### `version` {#member-version-1}

[`version`](https://reference.langchain.com/python/langchain-core/version)：提供 LangChain Core 的版本信息。

### `agents` {#member-agents-2}

[`agents`](https://reference.langchain.com/python/langchain-core/agents)：表示智能体动作、观察结果和最终返回值的结构定义。

### `retrievers` {#member-retrievers-3}

[`retrievers`](https://reference.langchain.com/python/langchain-core/retrievers)：用于文档检索的抽象接口。

### `env` {#member-env-4}

[`env`](https://reference.langchain.com/python/langchain-core/env)：提供读取 LangChain 运行环境信息的工具。

### `prompt_values` {#member-prompt_values-5}

[`prompt_values`](https://reference.langchain.com/python/langchain-core/prompt_values)：用于语言模型输入的提示值。

### `rate_limiters` {#member-rate_limiters-6}

[`rate_limiters`](https://reference.langchain.com/python/langchain-core/rate_limiters)：限流器接口及进程内令牌桶实现。

### `sys_info` {#member-sys_info-7}

[`sys_info`](https://reference.langchain.com/python/langchain-core/sys_info)：提供用于排查问题的系统和 Python 包信息。

### `globals` {#member-globals-8}

[`globals`](https://reference.langchain.com/python/langchain-core/globals)：用于读取和修改 LangChain 的全局配置。

### `exceptions` {#member-exceptions-9}

[`exceptions`](https://reference.langchain.com/python/langchain-core/exceptions)：LangChain 的自定义异常、错误代码和故障排查消息。

### `chat_sessions` {#member-chat_sessions-10}

[`chat_sessions`](https://reference.langchain.com/python/langchain-core/chat_sessions)：聊天会话及其字段的类型定义。

### `caches` {#member-caches-11}

[`caches`](https://reference.langchain.com/python/langchain-core/caches)：LLM 和聊天模型可选用的响应缓存。

### `chat_loaders` {#member-chat_loaders-12}

[`chat_loaders`](https://reference.langchain.com/python/langchain-core/chat_loaders)：聊天记录加载器的基础模块。

### `stores` {#member-stores-13}

[`stores`](https://reference.langchain.com/python/langchain-core/stores)：实现统一的键值存储接口及相关辅助功能。

### `structured_query` {#member-structured_query-14}

[`structured_query`](https://reference.langchain.com/python/langchain-core/structured_query)：结构化查询语言的内部表示。

### `cross_encoders` {#member-cross_encoders-15}

[`cross_encoders`](https://reference.langchain.com/python/langchain-core/cross_encoders)：定义交叉编码器（cross-encoder）的接口。

### `example_selectors` {#member-example_selectors-16}

[`example_selectors`](https://reference.langchain.com/python/langchain-core/example_selectors)：从候选示例中为提示词选择例子。

### `messages` {#member-messages-17}

[`messages`](https://reference.langchain.com/python/langchain-core/messages)：消息是用于提示词和聊天对话的对象。

### `prompts` {#member-prompts-18}

[`prompts`](https://reference.langchain.com/python/langchain-core/prompts)：用模板生成语言模型所需的文本、聊天消息和结构化输出提示。

### `runnables` {#member-runnables-19}

[`runnables`](https://reference.langchain.com/python/langchain-core/runnables)：可运行组件：调用、批处理、组合与流式处理。

### `tracers` {#member-tracers-20}

[`tracers`](https://reference.langchain.com/python/langchain-core/tracers)：追踪器用来记录运行的轨迹（trace）。

### `vectorstores` {#member-vectorstores-21}

[`vectorstores`](https://reference.langchain.com/python/langchain-core/vectorstores)：通过向量嵌入存储与检索相关文档。

### `output_parsers` {#member-output_parsers-22}

[`output_parsers`](https://reference.langchain.com/python/langchain-core/output_parsers)：`OutputParser` 类将大语言模型的调用输出解析为结构化数据。

### `outputs` {#member-outputs-23}

[`outputs`](https://reference.langchain.com/python/langchain-core/outputs)：语言模型和聊天模型的输出类型。

### `embeddings` {#member-embeddings-24}

[`embeddings`](https://reference.langchain.com/python/langchain-core/embeddings)：文本嵌入模型的接口和供测试使用的模拟实现。

### `decisions` {#member-decisions-25}

[`decisions`](https://reference.langchain.com/python/langchain-core/decisions)：决策模型针对文本、消息或结构化状态作答，返回带类型的概率结果。

### `callbacks` {#member-callbacks-26}

[`callbacks`](https://reference.langchain.com/python/langchain-core/callbacks)：通过回调处理器可以监听 LangChain 中的事件。

### `indexing` {#member-indexing-27}

[`indexing`](https://reference.langchain.com/python/langchain-core/indexing)：用于向量存储的文档索引工具。

### `documents` {#member-documents-28}

[`documents`](https://reference.langchain.com/python/langchain-core/documents)：定义用于检索的文档类型及相关数据结构。

### `load` {#member-load-29}

[`load`](https://reference.langchain.com/python/langchain-core/load)：序列化和反序列化 LangChain 对象。

### `utils` {#member-utils-30}

[`utils`](https://reference.langchain.com/python/langchain-core/utils)：用于转换工具定义和数据模式、解析 JSON、兼容 Pydantic 模型等的实用工具。

### `language_models` {#member-language_models-31}

[`language_models`](https://reference.langchain.com/python/langchain-core/language_models)：聊天模型与传统文本补全模型的核心抽象。

### `tools` {#member-tools-32}

[`tools`](https://reference.langchain.com/python/langchain-core/tools)：定义 Agent 可调用的工具及其转换辅助函数。

### `document_loaders` {#member-document_loaders-33}

[`document_loaders`](https://reference.langchain.com/python/langchain-core/document_loaders)：定义文档加载器和原始数据解析接口。
