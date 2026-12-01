---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/resolve"
title: "resolve"
qualifiedName: "langchain.agents.middleware._redaction.RedactionRule.resolve"
descriptionZh: "解析运行时使用的检测器，并返回不可变规则。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L405"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

解析运行时使用的检测器，并返回不可变规则。

## 签名 {#signature}

```python
def resolve(
    self,
) -> ResolvedRedactionRule:
    ...
```

## 返回值 {#returns}

`ResolvedRedactionRule`

解析完成的脱敏规则。
