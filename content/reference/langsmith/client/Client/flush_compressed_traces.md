---
source: "https://reference.langchain.com/python/langsmith/client/Client/flush_compressed_traces"
title: "flush_compressed_traces"
kind: "method"
descriptionZh: "强制发送压缩缓冲区中的运行记录。"
qualifiedName: "langsmith.client.Client.flush_compressed_traces"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L3943"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

强制发送压缩缓冲区中的运行记录。

## 签名 {#signature}

```python
flush_compressed_traces(
    self,
    attempts: int = 3,
    timeout: Optional[float] = None,
) -> None
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="attempts"></span>`attempts` | `int` | 否 | 发送请求的重试次数。 默认值：`3`。 |
| <span id="timeout"></span>`timeout` | `Optional[float]` | 否 | 等待已提交发送任务完成的最长秒数。默认值 `None` 表示不限时；这一上限不涵盖之前同步清空缓冲区和提交任务的时间。 |
