---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry"
title: "tool_retry"
qualifiedName: "langchain.agents.middleware.tool_retry"
descriptionZh: "智能体的工具重试中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的工具重试中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。

## 函数 {#functions}

- <span id="member-calculate_delay-0"></span>[`calculate_delay()`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/calculate_delay)：计算本次重试的等待时间，支持指数退避和可选的随机抖动。
- <span id="member-default_retry_on-1"></span>[`default_retry_on()`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/default_retry_on)：判断默认策略是否会重试给定异常。
- <span id="member-should_retry_exception-2"></span>[`should_retry_exception()`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/should_retry_exception)：判断给定异常是否应触发重试。
- <span id="member-validate_retry_params-3"></span>[`validate_retry_params()`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/validate_retry_params)：验证重试参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ToolRetryMiddleware-2"></span>[`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)：对符合条件的工具调用错误自动重试，支持指数退避、随机抖动和自定义失败处理。

## 类型别名 {#type-aliases}

- <span id="member-OnFailure-0"></span>[`OnFailure`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/OnFailure)：指定重试耗尽后如何处理失败的类型。
- <span id="member-RetryOn-1"></span>[`RetryOn`](https://reference.langchain.com/python/langchain/agents/middleware/_retry/RetryOn)：指定哪些异常可重试的类型。
