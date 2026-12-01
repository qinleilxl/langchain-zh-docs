---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_ip"
title: "detect_ip"
qualifiedName: "langchain.agents.middleware._redaction.detect_ip"
descriptionZh: "检测内容中的 IPv4 或 IPv6 地址。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L98"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检测内容中的 IPv4 或 IPv6 地址。

## 签名 {#signature}

```python
def detect_ip(
    content: str,
) -> list[PIIMatch]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要检测 IP 地址的文本内容。 |

## 返回值 {#returns}

`list[PIIMatch]`

检出的 IP 地址匹配项列表。

**说明：** 上游说明同时提到 IPv4 和 IPv6；LangChain 1.5.0 的固定实现只查找点分十进制格式的 IPv4 候选项，再调用 `ipaddress.ip_address` 做校验，因此不会匹配 IPv6 文本。
