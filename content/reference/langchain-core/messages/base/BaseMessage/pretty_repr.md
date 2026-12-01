---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_repr
title: pretty_repr
kind: method
descriptionZh: 获取易于阅读的消息表示。
qualifiedName: langchain_core.messages.base.BaseMessage.pretty_repr
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L308
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取易于阅读的消息表示。

## 签名 {#signature}

```python
def pretty_repr(self, html: bool=False) -> str: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import HumanMessage

msg = HumanMessage(content="What is the capital of France?")
print(msg.pretty_repr())
```

结果如下：

```txt
================================ Human Message =================================

What is the capital of France?
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="html"></span>`html` | `bool` | 否 | 是否将消息格式化为 HTML。为 `True` 时，消息会使用 HTML 标签格式化。 默认值：`False`。 |

## 返回值 {#returns}

`str`

易于阅读的消息表示。
