---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/has_dataset"
title: "has_dataset"
qualifiedName: "langsmith.client.Client.has_dataset"
descriptionZh: "检查当前 LangSmith 租户中是否存在指定数据集。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5616"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

检查当前 LangSmith 租户中是否存在指定数据集。

必须提供 `dataset_id` 或 `dataset_name`，且只能提供其中一个。

## 签名 {#signature}

```python
has_dataset(
    self,
    *,
    dataset_name: Optional[str] = None,
    dataset_id: Optional[ID_TYPE] = None,
) -> bool
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 要检查的数据集名称。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要检查的数据集 ID。默认值：`None`。 |

## 返回值 {#returns}

`bool`

数据集存在时返回 `True`，查不到数据集时返回 `False`。
