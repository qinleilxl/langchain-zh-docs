---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_datasets"
title: "list_datasets"
qualifiedName: "langsmith.client.Client.list_datasets"
descriptionZh: "通过 LangSmith API 列出数据集。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5782"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 列出数据集。

## 签名 {#signature}

```python
list_datasets(
    self,
    *,
    dataset_ids: Optional[list[ID_TYPE]] = None,
    data_type: Optional[str] = None,
    dataset_name: Optional[str] = None,
    dataset_name_contains: Optional[str] = None,
    metadata: Optional[dict[str, Any]] = None,
    limit: Optional[int] = None,
) -> Iterator[ls_schemas.Dataset]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_ids"></span>`dataset_ids` | `Optional[list[ID_TYPE]]` | 否 | 只返回 ID 在此列表中的数据集。默认值：`None`。 |
| <span id="data_type"></span>`data_type` | `Optional[str]` | 否 | 按数据集类型筛选。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 按完整数据集名称筛选。默认值：`None`。 |
| <span id="dataset_name_contains"></span>`dataset_name_contains` | `Optional[str]` | 否 | 只返回名称包含此字符串的数据集。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict[str, Any]]` | 否 | 用于筛选数据集的元数据字典。默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 最多返回的数据集数量。默认值：`None`。 |

## 返回值 {#returns}

`Iterator[ls_schemas.Dataset]`

逐个产生符合筛选条件的数据集。
