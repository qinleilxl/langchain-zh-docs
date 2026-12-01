---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/InvalidModuleError
title: InvalidModuleError
kind: exception
descriptionZh: 当反序列化要使用的模块或符号不在允许名单中时抛出的异常。
qualifiedName: langgraph.checkpoint.serde.jsonplus.InvalidModuleError
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py#L868
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

当反序列化要使用的模块或符号不在允许名单中时抛出的异常。

## 签名 {#signature}

```python
InvalidModuleError(
    message: str,
)
```

## 继承关系 {#extends}

`Exception`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, message: str)
```

- `message`：异常的错误说明。

## 属性 {#properties}

- <span id="member-message-0"></span>[`message`](https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/InvalidModuleError/message)：构造异常时提供的错误说明。
