---
source: "https://reference.langchain.com/python/langsmith/client/Client/cleanup"
title: "cleanup"
kind: "method"
descriptionZh: "手动清理后台线程。"
qualifiedName: "langsmith.client.Client.cleanup"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L10162"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

手动清理后台线程。

## 签名 {#signature}

```python
cleanup(
    self,
    timeout: Optional[float] = None,
) -> None
```

## 说明 {#description}

停止后台线程前，先通过 [`flush()`](https://reference.langchain.com/python/langsmith/client/Client/flush) 发送尚未写出的链路。传入 `timeout=0` 可跳过这一等待，例如在不允许网络 I/O 阻塞的错误处理流程或信号处理程序中。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="timeout"></span>`timeout` | `Optional[float]` | 否 | 等待待发送的链路完成的最长秒数。默认值 `None` 表示不限时。 |
