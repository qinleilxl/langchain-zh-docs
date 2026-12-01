---
source: "https://reference.langchain.com/python/langsmith/client/Client/run_is_shared"
title: "run_is_shared"
kind: "method"
descriptionZh: "检查某次运行是否已共享。"
qualifiedName: "langsmith.client.Client.run_is_shared"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4820"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

检查某次运行是否已共享。

## 签名 {#signature}

```python
run_is_shared(
    self,
    run_id: ID_TYPE,
) -> bool
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="run_id"></span>`run_id` | `Union[UUID, str]` | 是 | 要检查的运行 ID。 |

## 返回值 {#returns}

`bool`。已共享时返回 `True`，否则返回 `False`。
