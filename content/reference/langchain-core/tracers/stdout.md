---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/stdout"
title: "stdout"
qualifiedName: "langchain_core.tracers.stdout"
descriptionZh: "将运行相关消息输出到控制台的追踪器。也可指定函数接收日志字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/stdout.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将运行相关消息输出到控制台的追踪器。也可指定函数接收日志字符串。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-MILLISECONDS_IN_SECOND-1"></span>[`MILLISECONDS_IN_SECOND`](https://reference.langchain.com/python/langchain-core/tracers/stdout/MILLISECONDS_IN_SECOND)：一秒包含的毫秒数，固定为 `1000`，用于把运行耗时转换为毫秒。

## 函数 {#functions}

- <span id="member-get_bolded_text-0"></span>[`get_bolded_text`](https://reference.langchain.com/python/langchain-core/utils/input/get_bolded_text)：为控制台文本添加加粗样式。
- <span id="member-get_colored_text-1"></span>[`get_colored_text`](https://reference.langchain.com/python/langchain-core/utils/input/get_colored_text)：为控制台文本添加颜色。
- <span id="member-try_json_stringify-2"></span>[`try_json_stringify`](https://reference.langchain.com/python/langchain-core/tracers/stdout/try_json_stringify)：尝试将对象序列化为 JSON 字符串。
- <span id="member-elapsed-3"></span>[`elapsed`](https://reference.langchain.com/python/langchain-core/tracers/stdout/elapsed)：计算并格式化运行耗时。

## 类 {#classes}

- <span id="member-BaseTracer-0"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-FunctionCallbackHandler-1"></span>[`FunctionCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/stdout/FunctionCallbackHandler)：将格式化的追踪消息传给自定义函数的追踪器。
- <span id="member-ConsoleCallbackHandler-2"></span>[`ConsoleCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/stdout/ConsoleCallbackHandler)：将追踪消息打印到控制台的追踪器。
