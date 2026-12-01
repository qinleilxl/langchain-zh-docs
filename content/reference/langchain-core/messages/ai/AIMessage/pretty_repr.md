---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/pretty_repr
title: pretty_repr
kind: method
descriptionZh: 返回适合展示的易读消息表示。
qualifiedName: langchain_core.messages.ai.AIMessage.pretty_repr
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L353
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回适合展示的易读消息表示。

## 签名 {#signature}

```python
def pretty_repr(self, html: bool=False) -> str: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import AIMessage

msg = AIMessage(
    content="Let me check the weather.",
    tool_calls=[
        {"name": "get_weather", "args": {"city": "Paris"}, "id": "1"}
    ],
)
```

结果如下：

```python
>>> print(msg.pretty_repr())
================================== Ai Message ==================================

Let me check the weather.
Tool Calls:
  get_weather (1)
 Call ID: 1
  Args:
    city: Paris
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="html"></span>`html` | `bool` | 否 | 是否返回 HTML 格式的字符串。 默认值：`False`。 |

## 返回值 {#returns}

`str`

易于阅读的消息表示。
