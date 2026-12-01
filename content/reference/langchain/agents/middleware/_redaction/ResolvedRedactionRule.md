---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule"
title: "ResolvedRedactionRule"
qualifiedName: "langchain.agents.middleware._redaction.ResolvedRedactionRule"
descriptionZh: "已解析、可直接执行的脱敏规则。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L419"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

已解析、可直接执行的脱敏规则。

## 签名 {#signature}

```python
ResolvedRedactionRule(pii_type: str, strategy: RedactionStrategy, detector: Detector)
```

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    pii_type: str,
    strategy: RedactionStrategy,
    detector: Detector,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `pii_type` | `str` |
| `strategy` | `RedactionStrategy` |
| `detector` | `Detector` |

## 属性 {#properties}

- <span id="member-pii_type-0"></span>[`pii_type`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule/pii_type)：此已解析规则处理的个人身份信息类型名称。
- <span id="member-strategy-1"></span>[`strategy`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule/strategy)：检测完成后应用于匹配项的脱敏策略。
- <span id="member-detector-2"></span>[`detector`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule/detector)：解析完成、可直接对文本调用的检测函数。

## 方法 {#methods}

- <span id="member-apply-0"></span>[`apply()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule/apply)：对内容应用此规则，返回处理后的内容和匹配项。
