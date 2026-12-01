---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule"
title: "RedactionRule"
qualifiedName: "langchain.agents.middleware._redaction.RedactionRule"
descriptionZh: "配置单一类型的个人身份信息（PII）的处理方式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L397"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

配置单一类型的个人身份信息（PII）的处理方式。

## 签名 {#signature}

```python
RedactionRule(pii_type: str, strategy: RedactionStrategy='redact', detector: Detector | str | None=None)
```

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    pii_type: str,
    strategy: RedactionStrategy = 'redact',
    detector: Detector | str | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `pii_type` | `str` |
| `strategy` | `RedactionStrategy` |
| `detector` | `Detector \| str \| None` |

## 属性 {#properties}

- <span id="member-pii_type-0"></span>[`pii_type`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/pii_type)：此规则处理的个人身份信息类型名称。
- <span id="member-strategy-1"></span>[`strategy`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/strategy)：检出匹配项后采取的处理策略，默认为 `'redact'`。
- <span id="member-detector-2"></span>[`detector`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/detector)：可选的自定义检测函数或正则表达式。为 `None` 时，根据 `pii_type` 查找内置检测器。

## 方法 {#methods}

- <span id="member-resolve-0"></span>[`resolve()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/resolve)：解析运行时使用的检测器，并返回不可变规则。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
