---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/resolve_detector"
title: "resolve_detector"
qualifiedName: "langchain.agents.middleware._redaction.resolve_detector"
descriptionZh: "根据给定配置返回一个可调用的检测器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L339"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据给定配置返回一个可调用的检测器。

## 签名 {#signature}

```python
def resolve_detector(
    pii_type: str,
    detector: Detector | str | None,
) -> Detector:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="pii_type"></span>`pii_type` | `str` | 是 | 个人身份信息的类型名称。 |
| <span id="detector"></span>`detector` | `Detector \| str \| None` | 是 | 可选的自定义检测器或正则表达式。为 `None` 时，使用该个人身份信息类型对应的内置检测器。 |

## 返回值 {#returns}

`Detector`

解析得到的检测器。

## 异常 {#raises}

- `ValueError`：指定了未知的个人身份信息类型，且未提供自定义检测器或正则表达式时抛出。
