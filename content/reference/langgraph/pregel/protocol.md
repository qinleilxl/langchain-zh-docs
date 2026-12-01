---
source: https://reference.langchain.com/python/langgraph/pregel/protocol
title: protocol
kind: module
descriptionZh: 定义 Pregel 执行引擎与流式传递的接口。
qualifiedName: langgraph.pregel.protocol
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/protocol.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

定义 Pregel 执行引擎与流式传递的接口。

[`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol) 约定图调用、获取状态及更新状态的接口。[`StreamProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol) 保存流式回调和它接收的模式；回调接收 [`StreamChunk`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamChunk)。其他条目是这些接口用到的导入类型，详见各自的定义页。

## 类 {#classes}

- <span id="member-Command-0"></span>[`Command`](https://reference.langchain.com/python/langgraph/types/Command)：控制状态更新、后续路由或中断后恢复。
- <span id="member-GraphOutput-1"></span>[`GraphOutput`](https://reference.langchain.com/python/langgraph/types/GraphOutput)：包含最终输出及中断信息的 v2 返回对象。
- <span id="member-StateSnapshot-2"></span>[`StateSnapshot`](https://reference.langchain.com/python/langgraph/types/StateSnapshot)：图在某个时刻保存的状态快照。
- <span id="member-StateUpdate-3"></span>[`StateUpdate`](https://reference.langchain.com/python/langgraph/types/StateUpdate)：一条按节点归属的图状态更新。
- <span id="member-PregelProtocol-4"></span>[`PregelProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/PregelProtocol)：描述 Pregel 类执行引擎应实现的同步、异步和状态操作的抽象基类。
- <span id="member-StreamProtocol-5"></span>[`StreamProtocol`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamProtocol)：把流式事件回调与它接收的输出模式组合在一起。

## 属性与类型 {#properties}

- <span id="member-All-0"></span>[`All`](https://reference.langchain.com/python/langgraph/types/All)：在相关配置中用 `"*"` 代表所有节点。
- <span id="member-StreamMode-1"></span>[`StreamMode`](https://reference.langchain.com/python/langgraph/types/StreamMode)：用于选择图运行中的输出类型。
- <span id="member-StreamPart-2"></span>[`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart)：统一的 v2 流式片段类型。
- <span id="member-ContextT-3"></span>[`ContextT`](https://reference.langchain.com/python/langgraph/typing/ContextT)：运行时上下文的类型参数。
- <span id="member-InputT-4"></span>[`InputT`](https://reference.langchain.com/python/langgraph/typing/InputT)：图输入的类型参数。
- <span id="member-OutputT-5"></span>[`OutputT`](https://reference.langchain.com/python/langgraph/typing/OutputT)：图输出的类型参数。
- <span id="member-StateT-6"></span>[`StateT`](https://reference.langchain.com/python/langgraph/typing/StateT)：图状态的类型参数。
- <span id="member-StreamChunk-7"></span>[`StreamChunk`](https://reference.langchain.com/python/langgraph/pregel/protocol/StreamChunk)：内部流式事件的三元组，依次包含命名空间、输出模式名和数据。
