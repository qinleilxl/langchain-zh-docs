---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/read_dataset_shared_schema"
title: "read_dataset_shared_schema"
qualifiedName: "langsmith.client.Client.read_dataset_shared_schema"
descriptionZh: "读取数据集的共享信息。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4897"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取数据集的共享信息。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
read_dataset_shared_schema(
    self,
    dataset_id: Optional[ID_TYPE] = None,
    *,
    dataset_name: Optional[str] = None,
) -> ls_schemas.DatasetShareSchema
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.DatasetShareSchema`

包含共享令牌和共享链接的数据集共享信息。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
