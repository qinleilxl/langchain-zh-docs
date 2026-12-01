---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_print
title: pretty_print
kind: method
descriptionZh: 打印易于阅读的消息表示。
qualifiedName: langchain_core.messages.base.BaseMessage.pretty_print
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L343
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

打印易于阅读的消息表示。

## 签名 {#signature}

```python
def pretty_print(self) -> None: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import AIMessage

msg = AIMessage(content="The capital of France is Paris.")
msg.pretty_print()
```

结果如下：

```txt
================================== Ai Message ==================================

The capital of France is Paris.
```
