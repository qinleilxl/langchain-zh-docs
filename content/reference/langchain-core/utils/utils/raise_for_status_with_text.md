---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/raise_for_status_with_text"
title: "raise_for_status_with_text"
qualifiedName: "langchain_core.utils.utils.raise_for_status_with_text"
descriptionZh: "检查 HTTP 响应状态，并在异常中保留响应正文。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L58"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检查 HTTP 响应状态，并在异常中保留响应正文。

先调用 `response.raise_for_status()`。如果 Requests 抛出 `HTTPError`，则用响应正文作为新异常的消息，并保留原异常为原因。

## 签名 {#signature}

~~~python
raise_for_status_with_text(response: Response) -> None
~~~

## 参数 {#parameters}

- <span id="response"></span>`response`（`Response`）：要检查的 Requests 响应。

## 返回值 {#returns}

`None`：响应没有引发 HTTP 状态异常。

## 异常 {#raises}

HTTP 状态检查失败时抛出 `ValueError`。
