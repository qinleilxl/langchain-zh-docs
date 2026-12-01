---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization"
title: "summarization"
qualifiedName: "langchain.agents.middleware.summarization"
descriptionZh: "对会话历史生成摘要的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对会话历史生成摘要的中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)："表示结构化响应类型的类型变量；未指定时默认为 `Any`。"
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/logger)：摘要模块的 Python 日志记录器，用于记录摘要生成过程中的诊断信息。
- <span id="member-TokenCounter-2"></span>[`TokenCounter`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TokenCounter)：接收消息序列并返回 token 数的可调用对象类型。
- <span id="member-DEFAULT_SUMMARY_PROMPT-3"></span>[`DEFAULT_SUMMARY_PROMPT`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/DEFAULT_SUMMARY_PROMPT)：用于归纳对话历史的默认提示词。
- <span id="member-ContextFraction-4"></span>[`ContextFraction`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextFraction)：模型最大输入 token 数的比例。
- <span id="member-ContextTokens-5"></span>[`ContextTokens`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextTokens)：token 数。
- <span id="member-ContextMessages-6"></span>[`ContextMessages`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextMessages)：消息条数。

## 函数 {#functions}

- <span id="member-default_retry_on-0"></span>[`default_retry_on()`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/default_retry_on)："判断默认策略是否会重试给定异常。"
- <span id="member-internal_call_metadata-1"></span>[`internal_call_metadata()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/internal_call_metadata)
- <span id="member-init_chat_model-2"></span>[`init_chat_model()`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-TriggerClause-2"></span>[`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause)：通过一个字典定义摘要触发条件，所有填写的阈值都要达到。
- <span id="member-SummarizationMiddleware-3"></span>[`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)：当对话达到指定的长度阈值时，生成旧消息的摘要，同时保留近期消息。

## 类型别名 {#type-aliases}

- <span id="member-Summarizer-0"></span>[`Summarizer`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/Summarizer)：对被选中进行归纳的消息生成摘要。
- <span id="member-ContextSize-1"></span>[`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize)：表示对话上下文长度的类型别名，可按消息数、token 数或模型输入限制的比例指定。
