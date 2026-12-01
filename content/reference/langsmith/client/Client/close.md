---
source: "https://reference.langchain.com/python/langsmith/client/Client/close"
title: "close"
kind: "method"
descriptionZh: "释放此客户端占用的资源。"
qualifiedName: "langsmith.client.Client.close"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L10182"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

释放此客户端占用的资源。

## 签名 {#signature}

```python
close(
    self,
    timeout: Optional[float] = None,
) -> None
```

## 说明 {#description}

先调用 [`cleanup()`](https://reference.langchain.com/python/langsmith/client/Client/cleanup) 发送待处理的链路并停止后台线程，然后关闭底层 `requests.Session` 并注销 `atexit` 处理程序，避免进程在退出前一直持有该会话。可以安全地多次调用此方法。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="timeout"></span>`timeout` | `Optional[float]` | 否 | 传给 `cleanup()` 和 `flush()` 的等待上限（秒）。默认值 `None` 表示不限时；传入 `0` 则跳过等待。 |
