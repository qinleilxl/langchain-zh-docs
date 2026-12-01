---
source: https://reference.langchain.com/python/deepagents/backends/protocol/ContextLine
title: ContextLine
kind: class
descriptionZh: grep 命中行附近未命中的一行，用作 context_lines 所请求的上下文。
qualifiedName: deepagents.backends.protocol.ContextLine
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L149
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`grep` 命中行附近未命中的一行，用作 `context_lines` 所请求的上下文。

## 签名 {#signature}

```python
ContextLine()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    line: int,
    text: str,
)
```

## 字段与属性 {#properties}

- <span id="member-line-0"></span>[`line`](https://reference.langchain.com/python/deepagents/backends/protocol/ContextLine/line)：该上下文行的行号，从 1 开始。

  ```python
  line: int
  ```

- <span id="member-text-1"></span>[`text`](https://reference.langchain.com/python/deepagents/backends/protocol/ContextLine/text)：该上下文行的文本。

  ```python
  text: str
  ```
