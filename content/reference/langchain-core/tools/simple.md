---
source: https://reference.langchain.com/python/langchain-core/tools/simple
title: simple
kind: module
descriptionZh: 提供直接接收函数或协程函数的单输入工具。
qualifiedName: langchain_core.tools.simple
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/simple.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

直接接收普通函数或协程函数的工具。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)

## 类 {#classes}

- <span id="member-AsyncCallbackManagerForToolRun-0"></span>[`AsyncCallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForToolRun)
- <span id="member-CallbackManagerForToolRun-1"></span>[`CallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForToolRun)
- <span id="member-RunnableConfig-2"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)
- <span id="member-BaseTool-3"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)
- <span id="member-ToolException-4"></span>[`ToolException`](https://reference.langchain.com/python/langchain-core/tools/base/ToolException)：可通过工具的错误处理配置返回给智能体的工具执行异常。
- <span id="member-ToolCall-5"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-Tool-6"></span>[`Tool`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool)：从普通函数或协程函数构建的单输入工具。

## 类型别名 {#type-aliases}

- <span id="member-ArgsSchema-0"></span>[`ArgsSchema`](https://reference.langchain.com/python/langchain-core/tools/base/ArgsSchema)：工具参数模式的类型别名，可以是 Pydantic 模型类或 JSON Schema 字典。
