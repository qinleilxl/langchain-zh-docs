---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/update_dataset_splits"
title: "update_dataset_splits"
qualifiedName: "langsmith.client.Client.update_dataset_splits"
descriptionZh: "向数据集的指定子集（split）添加样例，或从中移除样例。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7526"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

向数据集的指定子集（split）添加样例，或从中移除样例。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
update_dataset_splits(
    self,
    *,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    split_name: str,
    example_ids: list[ID_TYPE],
    remove: bool = False,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要更新的数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 要更新的数据集名称。默认值：`None`。 |
| <span id="split_name"></span>`split_name` | `str` | 是 | 要更新的子集名称。 |
| <span id="example_ids"></span>`example_ids` | `list[ID_TYPE]` | 是 | 要添加到子集或从子集中移除的样例 ID 列表。 |
| <span id="remove"></span>`remove` | `bool` | 否 | 为 `True` 时从子集中移除这些样例；为 `False` 时将它们加入子集。默认值：`False`。 |

## 返回值 {#returns}

`None`

无返回值。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
