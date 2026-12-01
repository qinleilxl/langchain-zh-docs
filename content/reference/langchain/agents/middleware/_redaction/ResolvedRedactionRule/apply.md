---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule/apply"
title: "apply"
qualifiedName: "langchain.agents.middleware._redaction.ResolvedRedactionRule.apply"
descriptionZh: "对内容应用此规则，返回处理后的内容和匹配项。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L427"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对内容应用此规则，返回处理后的内容和匹配项。

## 签名 {#signature}

```python
def apply(
    self,
    content: str,
) -> tuple[str, list[PIIMatch]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要扫描并脱敏的文本内容。 |

## 返回值 {#returns}

`tuple[str, list[PIIMatch]]`

一个二元组，依次包含处理后的内容和检出的匹配项列表。
