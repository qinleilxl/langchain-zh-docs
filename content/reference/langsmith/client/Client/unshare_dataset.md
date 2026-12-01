---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/unshare_dataset"
title: "unshare_dataset"
qualifiedName: "langsmith.client.Client.unshare_dataset"
descriptionZh: "删除数据集的共享链接。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4976"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

删除数据集的共享链接。

## 签名 {#signature}

```python
unshare_dataset(
    self,
    dataset_id: ID_TYPE,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `ID_TYPE` | 是 | 要取消共享的数据集 ID。 |

## 返回值 {#returns}

`None`

无返回值。
