---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_dataset_versions"
title: "list_dataset_versions"
qualifiedName: "langsmith.client.Client.list_dataset_versions"
descriptionZh: "列出数据集的版本。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5920"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出数据集的版本。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
list_dataset_versions(
    self,
    *,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    search: Optional[str] = None,
    limit: Optional[int] = None,
) -> Iterator[ls_schemas.DatasetVersion]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |
| <span id="search"></span>`search` | `Optional[str]` | 否 | 用于筛选版本的搜索查询。默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 最多返回的版本数。默认值：`None`。 |

## 返回值 {#returns}

`Iterator[ls_schemas.DatasetVersion]`

逐个产生符合筛选条件的数据集版本。
