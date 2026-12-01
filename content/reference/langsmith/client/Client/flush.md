---
source: "https://reference.langchain.com/python/langsmith/client/Client/flush"
title: "flush"
kind: "method"
descriptionZh: "发送链路队列和压缩缓冲区中的待处理数据。"
qualifiedName: "langsmith.client.Client.flush"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L3978"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

发送链路队列和压缩缓冲区中的待处理数据。

## 签名 {#signature}

```python
flush(
    self,
    timeout: Optional[float] = None,
) -> None
```

## 说明 {#description}

如果设置了 `process_buffered_run_ops`，还会等待它处理完已缓冲的运行；回调执行较慢也会占用等待时限。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="timeout"></span>`timeout` | `Optional[float]` | 否 | 等待待处理链路发送完毕的最长秒数。默认值 `None` 表示不限时；传入 `0` 则立即返回。 |
