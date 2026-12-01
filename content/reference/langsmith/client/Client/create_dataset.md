---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/create_dataset"
title: "create_dataset"
qualifiedName: "langsmith.client.Client.create_dataset"
descriptionZh: "通过 LangSmith API 创建数据集。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5537"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 创建数据集。

## 签名 {#signature}

```python
create_dataset(
    self,
    dataset_name: str,
    *,
    description: Optional[str] = None,
    data_type: ls_schemas.DataType = ls_schemas.DataType.kv,
    inputs_schema: Optional[dict[str, Any]] = None,
    outputs_schema: Optional[dict[str, Any]] = None,
    transformations: Optional[list[ls_schemas.DatasetTransformation]] = None,
    metadata: Optional[dict] = None,
    tag_value_ids: Optional[list[ID_TYPE]] = None,
) -> ls_schemas.Dataset
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_name"></span>`dataset_name` | `str` | 是 | 数据集名称。 |
| <span id="description"></span>`description` | `Optional[str]` | 否 | 数据集说明。默认值：`None`。 |
| <span id="data_type"></span>`data_type` | `ls_schemas.DataType` | 否 | 数据集的类型。默认值：`ls_schemas.DataType.kv`。 |
| <span id="inputs_schema"></span>`inputs_schema` | `Optional[dict[str, Any]]` | 否 | 数据集输入的模式定义。默认值：`None`。 |
| <span id="outputs_schema"></span>`outputs_schema` | `Optional[dict[str, Any]]` | 否 | 数据集输出的模式定义。默认值：`None`。 |
| <span id="transformations"></span>`transformations` | `Optional[list[ls_schemas.DatasetTransformation]]` | 否 | 要应用于数据集的数据转换列表。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict]` | 否 | 与数据集关联的附加元数据。默认值：`None`。 |
| <span id="tag_value_ids"></span>`tag_value_ids` | `Optional[list[ID_TYPE]]` | 否 | 在创建数据集时应用的标签值 ID 列表。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Dataset`

创建的数据集。
