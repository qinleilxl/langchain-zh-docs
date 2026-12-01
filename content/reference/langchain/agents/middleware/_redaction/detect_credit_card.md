---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_credit_card"
title: "detect_credit_card"
qualifiedName: "langchain.agents.middleware._redaction.detect_credit_card"
descriptionZh: "在内容中检测通过 Luhn 校验的信用卡号。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L71"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在内容中检测通过 Luhn 校验的信用卡号。

## 签名 {#signature}

```python
def detect_credit_card(
    content: str,
) -> list[PIIMatch]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要检测信用卡号的文本内容。 |

## 返回值 {#returns}

`list[PIIMatch]`

检出的信用卡号匹配项列表。
