---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_dataset_splits"
title: "list_dataset_splits"
qualifiedName: "langsmith.client.Client.list_dataset_splits"
descriptionZh: "列出数据集指定版本的子集（split）。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7491"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出数据集指定版本的子集（split）。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
list_dataset_splits(
    self,
    *,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    as_of: Optional[Union[str, datetime.datetime]] = None,
) -> list[str]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |
| <span id="as_of"></span>`as_of` | `Optional[Union[str, datetime.datetime]]` | 否 | 要查看子集的数据集版本。可传入时间戳或字符串形式的版本标签；未指定时查询最新版本。默认值：`None`。 |

## 返回值 {#returns}

`list[str]`

数据集的子集名称列表。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
