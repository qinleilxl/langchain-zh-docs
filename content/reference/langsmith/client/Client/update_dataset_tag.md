---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/update_dataset_tag"
title: "update_dataset_tag"
qualifiedName: "langsmith.client.Client.update_dataset_tag"
descriptionZh: "添加或移动数据集的版本标签。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5860"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

添加或移动数据集的版本标签。

如果该标签已经指向同一数据集的其他版本，就把它移到这次指定的版本。`as_of` 必须与目标版本的时间戳精确匹配；可以先用 [`read_dataset_version`](https://reference.langchain.com/python/langsmith/client/Client/read_dataset_version) 查到该时间戳。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
update_dataset_tag(
    self,
    *,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    as_of: datetime.datetime,
    tag: str,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要更新的数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 要更新的数据集名称。默认值：`None`。 |
| <span id="as_of"></span>`as_of` | `datetime.datetime` | 是 | 要添加标签的数据集版本的精确时间戳。 |
| <span id="tag"></span>`tag` | `str` | 是 | 要分配给该版本的标签。 |

## 返回值 {#returns}

`None`

无返回值。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
