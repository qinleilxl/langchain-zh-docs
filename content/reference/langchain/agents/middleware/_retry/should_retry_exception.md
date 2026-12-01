---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/should_retry_exception"
title: "should_retry_exception"
qualifiedName: "langchain.agents.middleware._retry.should_retry_exception"
descriptionZh: "判断给定异常是否应触发重试。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L79"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

判断给定异常是否应触发重试。

## 签名 {#signature}

```python
def should_retry_exception(
    exc: Exception,
    retry_on: RetryOn,
) -> bool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="exc"></span>`exc` | `Exception` | 是 | 实际发生的异常。 |
| <span id="retry_on"></span>`retry_on` | `RetryOn` | 是 | 需要重试的异常类型元组，或者接收异常并在需要重试时返回 `True` 的可调用对象。 |

## 返回值 {#returns}

`bool`

应重试时返回 `True`，否则返回 `False`。
