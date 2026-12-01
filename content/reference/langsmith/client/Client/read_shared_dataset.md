---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/read_shared_dataset"
title: "read_shared_dataset"
qualifiedName: "langsmith.client.Client.read_shared_dataset"
descriptionZh: "读取一个已共享的数据集。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4992"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取一个已共享的数据集。

## 签名 {#signature}

```python
read_shared_dataset(
    self,
    share_token: str,
) -> ls_schemas.Dataset
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="share_token"></span>`share_token` | `str` | 是 | 数据集的共享令牌或共享链接。 |

## 返回值 {#returns}

`ls_schemas.Dataset`

查询到的共享数据集。
