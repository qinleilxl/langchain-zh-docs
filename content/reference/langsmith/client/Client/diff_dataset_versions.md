---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/diff_dataset_versions"
title: "diff_dataset_versions"
qualifiedName: "langsmith.client.Client.diff_dataset_versions"
descriptionZh: "比较同一数据集的两个版本。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5685"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

比较同一数据集的两个版本。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
diff_dataset_versions(
    self,
    dataset_id: Optional[ID_TYPE] = None,
    *,
    dataset_name: Optional[str] = None,
    from_version: Union[str, datetime.datetime],
    to_version: Union[str, datetime.datetime],
) -> ls_schemas.DatasetDiffInfo
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |
| <span id="from_version"></span>`from_version` | `Union[str, datetime.datetime]` | 是 | 作为比较起点的版本，用版本标签或时间戳指定。 |
| <span id="to_version"></span>`to_version` | `Union[str, datetime.datetime]` | 是 | 要与起点比较的目标版本，用版本标签或时间戳指定。 |

## 返回值 {#returns}

`ls_schemas.DatasetDiffInfo`

两个版本之间的差异。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
