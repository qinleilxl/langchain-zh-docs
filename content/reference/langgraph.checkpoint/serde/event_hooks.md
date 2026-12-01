---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks
title: event_hooks
kind: module
descriptionZh: 注册反序列化允许名单事件的监听器，并向已注册的监听器分发事件。
qualifiedName: langgraph.checkpoint.serde.event_hooks
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/event_hooks.py
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

注册反序列化允许名单事件的监听器，并向已注册的监听器分发事件。

## 属性和常量 {#attribute}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/logger)：用于记录事件监听器异常的模块日志记录器。
- <span id="member-SerdeEventListener-1"></span>[`SerdeEventListener`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEventListener)：`Callable[[SerdeEvent], None]`。序列化事件监听器的类型别名：接受一个 `SerdeEvent` 并返回 `None`。

## 函数 {#function}

- <span id="member-register_serde_event_listener-0"></span>[`register_serde_event_listener`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/register_serde_event_listener)：注册一个反序列化允许名单事件的监听器。
- <span id="member-emit_serde_event-1"></span>[`emit_serde_event`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/emit_serde_event)：向所有已注册的监听器发送序列化事件。

## 类和协议 {#class}

- <span id="member-SerdeEvent-0"></span>[`SerdeEvent`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent)：序列化组件分发的反序列化允许名单事件，以带类型的字典表示。
