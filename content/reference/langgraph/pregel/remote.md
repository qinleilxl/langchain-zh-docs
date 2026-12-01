---
source: https://reference.langchain.com/python/langgraph/pregel/remote
title: remote
kind: module
descriptionZh: 用于调用远程 LangGraph Server API 的 Pregel 客户端。
qualifiedName: langgraph.pregel.remote
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/remote.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

用于调用远程 LangGraph Server API 的 Pregel 客户端。

[`RemoteGraph`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph) 提供同步或异步的图调用、流式输出和状态查询，可用作另一个图的节点。常规远程流中的错误事件会引发 [`RemoteException`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteException)。本页列出的其他导入名称链接到定义它们的模块。

## 类 {#classes}

- <span id="member-GraphInterrupt-0"></span>[`GraphInterrupt`](https://reference.langchain.com/python/langgraph/errors/GraphInterrupt)
- <span id="member-ParentCommand-1"></span>[`ParentCommand`](https://reference.langchain.com/python/langgraph/errors/ParentCommand)
- <span id="member-PregelProtocol-2"></span>[`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)
- <span id="member-StreamProtocol-3"></span>[`StreamProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol)
- <span id="member-Command-4"></span>[`Command`](https://reference.langchain.com/python/langgraph/types/Command)
- <span id="member-GraphOutput-5"></span>[`GraphOutput`](https://reference.langchain.com/python/langgraph/types/GraphOutput)
- <span id="member-Interrupt-6"></span>[`Interrupt`](https://reference.langchain.com/python/langgraph/types/Interrupt)
- <span id="member-PregelTask-7"></span>[`PregelTask`](https://reference.langchain.com/python/langgraph/types/PregelTask)
- <span id="member-StateSnapshot-8"></span>[`StateSnapshot`](https://reference.langchain.com/python/langgraph/types/StateSnapshot)
- <span id="member-RemoteException-9"></span>[`RemoteException`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteException)：远程图报告运行错误时引发的异常。
- <span id="member-RemoteGraph-10"></span>[`RemoteGraph`](https://reference.langchain.com/python/langgraph/pregel/remote/RemoteGraph)：通过 LangGraph Server API 调用远程图的客户端。

## 引用的函数 {#functions}

- <span id="member-merge_configs-0"></span>[`merge_configs()`](https://reference.langchain.com/python/langgraph/_internal/_config/merge_configs)

## 属性 {#properties}

- <span id="member-CONF-0"></span>[`CONF`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONF)
- <span id="member-CONFIG_KEY_CHECKPOINT_ID-1"></span>[`CONFIG_KEY_CHECKPOINT_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINT_ID)
- <span id="member-CONFIG_KEY_CHECKPOINT_MAP-2"></span>[`CONFIG_KEY_CHECKPOINT_MAP`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINT_MAP)
- <span id="member-CONFIG_KEY_CHECKPOINT_NS-3"></span>[`CONFIG_KEY_CHECKPOINT_NS`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_CHECKPOINT_NS)
- <span id="member-CONFIG_KEY_STREAM-4"></span>[`CONFIG_KEY_STREAM`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_STREAM)
- <span id="member-CONFIG_KEY_STRICT_RESUME-5"></span>[`CONFIG_KEY_STRICT_RESUME`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_STRICT_RESUME)
- <span id="member-CONFIG_KEY_TASK_ID-6"></span>[`CONFIG_KEY_TASK_ID`](https://reference.langchain.com/python/langgraph/_internal/_constants/CONFIG_KEY_TASK_ID)
- <span id="member-INTERRUPT-7"></span>[`INTERRUPT`](https://reference.langchain.com/python/langgraph/_internal/_constants/INTERRUPT)
- <span id="member-NS_SEP-8"></span>[`NS_SEP`](https://reference.langchain.com/python/langgraph/_internal/_constants/NS_SEP)
- <span id="member-All-9"></span>[`All`](https://reference.langchain.com/python/langgraph/types/All)
- <span id="member-StreamMode-10"></span>[`StreamMode`](https://reference.langchain.com/python/langgraph/types/StreamMode)
- <span id="member-StreamPart-11"></span>[`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart)
- <span id="member-logger-12"></span>[`logger`](https://reference.langchain.com/python/langgraph/pregel/remote/logger)：远程图客户端模块的日志记录器。
