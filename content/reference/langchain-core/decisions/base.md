---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/decisions/base"
title: "base"
qualifiedName: "langchain_core.decisions.base"
descriptionZh: "定义决策模型的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义决策模型的基类。

## 属性 {#properties}

- <span id="member-Question-0"></span>[`Question`](https://reference.langchain.com/python/langchain-core/decisions/types/Question)：决策模型接受的各类问题组成的可辨识联合类型。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/decisions/base/logger)：决策模型基类模块的日志记录器。

## 函数 {#functions}

- <span id="member-ensure_config-0"></span>[`ensure_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)：补齐并规范化 Runnable 配置。
- <span id="member-run_in_executor-1"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行函数。

## 类 {#classes}

- <span id="member-ClassifierRequest-0"></span>[`ClassifierRequest`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest)：调用决策模型一次所需的完整输入。
- <span id="member-ClassifierResponse-1"></span>[`ClassifierResponse`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse)：一次分类请求返回的带类型的答案和元数据。
- <span id="member-RunnableConfig-2"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：Runnable 的运行配置。
- <span id="member-RunnableSerializable-3"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)：可序列化为 JSON 的 Runnable 基类。
- <span id="member-BaseDecisionModel-4"></span>[`BaseDecisionModel`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel)：针对文本、消息或结构化状态回答带类型的问题。

## 类型别名 {#type-aliases}

- <span id="member-State-0"></span>[`State`](https://reference.langchain.com/python/langchain-core/decisions/types/State)：决策模型接受的顶层状态。
