---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_url"
title: "detect_url"
qualifiedName: "langchain.agents.middleware._redaction.detect_url"
descriptionZh: "用正则表达式和 Python 标准库校验来检测内容中的 URL。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L149"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用正则表达式和 Python 标准库校验来检测内容中的 URL。

## 签名 {#signature}

```python
def detect_url(
    content: str,
) -> list[PIIMatch]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要检测 URL 的文本内容。 |

## 返回值 {#returns}

`list[PIIMatch]`

检出的 URL 匹配项列表。
