---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError"
title: "PIIDetectionError"
qualifiedName: "langchain.agents.middleware._redaction.PIIDetectionError"
descriptionZh: "配置为阻止检出的敏感值时抛出此异常。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

配置为阻止检出的敏感值时抛出此异常。

## 签名 {#signature}

```python
PIIDetectionError(
    pii_type: str,
    matches: Sequence[PIIMatch],
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="pii_type"></span>`pii_type` | `str` | 是 | 检出的敏感信息类型名称。 |
| <span id="matches"></span>`matches` | `Sequence[PIIMatch]` | 是 | 该类型检出的全部匹配项。 |

## 继承关系 {#extends}

- [`Exception`](https://docs.python.org/3/library/exceptions.html#Exception)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    pii_type: str,
    matches: Sequence[PIIMatch],
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `pii_type` | `str` |
| `matches` | `Sequence[PIIMatch]` |

## 属性 {#properties}

- <span id="member-pii_type-0"></span>[`pii_type`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError/pii_type)：触发异常的个人身份信息类型名称。
- <span id="member-matches-1"></span>[`matches`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError/matches)：触发异常的个人身份信息匹配项列表。
