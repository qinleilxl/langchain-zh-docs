---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/read_dataset_version"
title: "read_dataset_version"
qualifiedName: "langsmith.client.Client.read_dataset_version"
descriptionZh: "按时间戳或确切的标签查找数据集版本。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5955"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

按时间戳或确切的标签查找数据集版本。

必须提供 `dataset_id` 或 `dataset_name`。请在 `as_of` 和 `tag` 中选择一个，以指定要读取的版本。

## 签名 {#signature}

```python
read_dataset_version(
    self,
    *,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    as_of: Optional[datetime.datetime] = None,
    tag: Optional[str] = None,
) -> ls_schemas.DatasetVersion
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |
| <span id="as_of"></span>`as_of` | `Optional[datetime.datetime]` | 否 | 查询截止时间。返回不晚于此时间的最近版本。默认值：`None`。 |
| <span id="tag"></span>`tag` | `Optional[str]` | 否 | 要查找的版本标签，必须精确匹配。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.DatasetVersion`

查询到的数据集版本。

## 异常 {#raises}

`ValueError`：未提供版本时间戳或标签，或同时提供了两者。
