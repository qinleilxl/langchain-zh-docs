---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch"
title: "PIIMatch"
qualifiedName: "langchain.agents.middleware._redaction.PIIMatch"
descriptionZh: "表示一项检出的敏感数据。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L20"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示一项检出的敏感数据。

## 签名 {#signature}

```python
class PIIMatch(TypedDict):
    type: str
    value: str
    start: int
    end: int
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `str` |
| `value` | `str` |
| `start` | `int` |
| `end` | `int` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch/type)：匹配到的个人身份信息类型，例如 `email`。
- <span id="member-value-1"></span>[`value`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch/value)：从原始文本中匹配到的敏感值，尚未脱敏。
- <span id="member-start-2"></span>[`start`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch/start)：匹配开始的字符索引，从零计数。
- <span id="member-end-3"></span>[`end`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch/end)：匹配结束的字符索引，不包含该位置的字符。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
