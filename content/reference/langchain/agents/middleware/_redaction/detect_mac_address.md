---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_mac_address"
title: "detect_mac_address"
qualifiedName: "langchain.agents.middleware._redaction.detect_mac_address"
descriptionZh: "检测内容中的 MAC 地址。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L128"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检测内容中的 MAC 地址。

## 签名 {#signature}

```python
def detect_mac_address(
    content: str,
) -> list[PIIMatch]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要检测 MAC 地址的文本内容。 |

## 返回值 {#returns}

`list[PIIMatch]`

检出的 MAC 地址匹配项列表。
