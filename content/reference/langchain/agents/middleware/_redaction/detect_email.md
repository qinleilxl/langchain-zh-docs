---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_email"
title: "detect_email"
qualifiedName: "langchain.agents.middleware._redaction.detect_email"
descriptionZh: "检测内容中的电子邮件地址。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L50"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检测内容中的电子邮件地址。

## 签名 {#signature}

```python
def detect_email(
    content: str,
) -> list[PIIMatch]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要检测电子邮件地址的文本内容。 |

## 返回值 {#returns}

`list[PIIMatch]`

检出的电子邮件地址匹配项列表。
