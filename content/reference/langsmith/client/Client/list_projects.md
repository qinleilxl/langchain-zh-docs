---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_projects"
title: "list_projects"
qualifiedName: "langsmith.client.Client.list_projects"
descriptionZh: "通过 LangSmith API 列出项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5444"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 列出项目。

## 签名 {#signature}

```python
list_projects(
    self,
    project_ids: Optional[list[ID_TYPE]] = None,
    name: Optional[str] = None,
    name_contains: Optional[str] = None,
    reference_dataset_id: Optional[ID_TYPE] = None,
    reference_dataset_name: Optional[str] = None,
    reference_free: Optional[bool] = None,
    include_stats: Optional[bool] = None,
    dataset_version: Optional[str] = None,
    limit: Optional[int] = None,
    metadata: Optional[dict[str, Any]] = None,
) -> Iterator[ls_schemas.TracerSessionResult]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_ids"></span>`project_ids` | `Optional[list[ID_TYPE]]` | 否 | 只返回 ID 在此列表中的项目。默认值：`None`。 |
| <span id="name"></span>`name` | `Optional[str]` | 否 | 按完整项目名称筛选。默认值：`None`。 |
| <span id="name_contains"></span>`name_contains` | `Optional[str]` | 否 | 只返回名称包含此字符串的项目。默认值：`None`。 |
| <span id="reference_dataset_id"></span>`reference_dataset_id` | `Optional[ID_TYPE]` | 否 | 按所关联的参考数据集 ID 筛选。默认值：`None`。 |
| <span id="reference_dataset_name"></span>`reference_dataset_name` | `Optional[str]` | 否 | 按所关联的参考数据集名称筛选。默认值：`None`。 |
| <span id="reference_free"></span>`reference_free` | `Optional[bool]` | 否 | 设为 `True` 时，只返回未关联数据集的项目。默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 最多返回的项目数。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict[str, Any]]` | 否 | 用于筛选项目的元数据。默认值：`None`。 |
| <span id="include_stats"></span>`include_stats` | `Optional[bool]` | 否 | 返回的项目是否包含汇总统计数据。默认值：`None`。 |
| <span id="dataset_version"></span>`dataset_version` | `Optional[str]` | 否 | 按参考数据集的版本筛选。默认值：`None`。 |

## 返回值 {#returns}

`Iterator[ls_schemas.TracerSessionResult]`

逐个产生符合筛选条件的项目。

## 异常 {#raises}

`ValueError`：同时提供了 `reference_dataset_id` 和 `reference_dataset_name`。
