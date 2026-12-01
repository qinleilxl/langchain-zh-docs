---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent
title: SerdeEvent
kind: class
descriptionZh: 序列化组件分发的反序列化允许名单事件，以带类型的字典表示。
qualifiedName: langgraph.checkpoint.serde.event_hooks.SerdeEvent
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/event_hooks.py#L13
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

序列化组件分发的反序列化允许名单事件，以带类型的字典表示。

## 签名 {#signature}

```python
class SerdeEvent(TypedDict):
    kind: str
    module: str
    name: str
    method: NotRequired[str]
```

## 继承关系 {#extends}

`TypedDict`

## 构造 {#constructors}

<span id="member-__init__-0"></span>

用字典提供 `kind`、`module` 和 `name` 三个必填字段；`method` 可以省略。

## 属性 {#properties}

- <span id="member-kind-0"></span>[`kind`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent/kind)：事件的类别，例如某个类型未获准反序列化。
- <span id="member-module-1"></span>[`module`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent/module)：受此事件影响的 Python 模块名称。
- <span id="member-name-2"></span>[`name`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent/name)：受此事件影响的 Python 符号名称。
- <span id="member-method-3"></span>[`method`](https://reference.langchain.com/python/langgraph.checkpoint/serde/event_hooks/SerdeEvent/method)：事件涉及的方法名，仅在适用时提供。
