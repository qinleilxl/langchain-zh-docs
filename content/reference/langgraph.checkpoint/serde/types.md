---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/types
title: types
kind: module
descriptionZh: 检查点与图运行时共用的通道协议、任务发送协议和内部名称。
qualifiedName: langgraph.checkpoint.serde.types
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/types.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

检查点与图运行时共用的通道协议、任务发送协议和内部名称。

## 属性和常量 {#attribute}

- <span id="member-ERROR-0"></span>[`ERROR`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ERROR)：`str`。记录错误的特殊写入所用的内部名称。
- <span id="member-SCHEDULED-1"></span>[`SCHEDULED`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SCHEDULED)：`str`。记录任务已调度状态的特殊写入所用的内部名称。
- <span id="member-INTERRUPT-2"></span>[`INTERRUPT`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/INTERRUPT)：`str`。记录中断的特殊写入所用的内部名称。
- <span id="member-RESUME-3"></span>[`RESUME`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/RESUME)：`str`。记录恢复值的特殊写入所用的内部名称。
- <span id="member-TASKS-4"></span>[`TASKS`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/TASKS)：`str`。Pregel 用于记录任务的内部通道名称。
- <span id="member-Value-5"></span>[`Value`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/Value)：表示通道读取值类型的协变类型变量。
- <span id="member-Update-6"></span>[`Update`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/Update)：表示通道接收的更新类型的逆变类型变量。
- <span id="member-C-7"></span>[`C`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/C)：表示通道检查点数据类型的类型变量。

## 类和协议 {#class}

- <span id="member-ChannelProtocol-0"></span>[`ChannelProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/ChannelProtocol)：定义检查点保存和恢复所需的通道接口，与 `BaseChannel` 的相应接口一致。
- <span id="member-SendProtocol-1"></span>[`SendProtocol`](https://reference.langchain.com/python/langgraph.checkpoint/serde/types/SendProtocol)：描述向指定节点发送数据时所需的结构，与 `Send` 的相应接口一致。
