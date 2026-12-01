---
source: "https://reference.langchain.com/python/langsmith/client/Client/update_example"
title: "update_example"
kind: "method"
descriptionZh: "更新指定的样例。"
qualifiedName: "langsmith.client.Client.update_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7172"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

更新指定的样例。

## 签名 {#signature}

```python
update_example(
    self,
    example_id: ID_TYPE,
    *,
    inputs: Optional[dict[str, Any]] = None,
    outputs: Optional[Mapping[str, Any]] = None,
    metadata: Optional[dict] = None,
    split: Optional[str | list[str]] = None,
    dataset_id: Optional[ID_TYPE] = None,
    attachments_operations: Optional[ls_schemas.AttachmentsOperations] = None,
    attachments: Optional[ls_schemas.Attachments] = None,
) -> dict[str, Any]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="example_id"></span>`example_id` | `ID_TYPE` | 是 | 要更新的样例 ID。 |
| <span id="inputs"></span>`inputs` | `Optional[dict[str, Any]]` | 否 | 新的样例输入。默认值：`None`。 |
| <span id="outputs"></span>`outputs` | `Optional[Mapping[str, Any]]` | 否 | 新的样例输出。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict]` | 否 | 新的样例元数据。默认值：`None`。 |
| <span id="split"></span>`split` | `Optional[str \| list[str]]` | 否 | 要设置的数据集划分，例如 `train`（训练集）、`test`（测试集）或 `validation`（验证集）。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要将样例移入的数据集 ID。默认值：`None`。 |
| <span id="attachments_operations"></span>`attachments_operations` | `Optional[ls_schemas.AttachmentsOperations]` | 否 | 要对附件执行的操作。默认值：`None`。 |
| <span id="attachments"></span>`attachments` | `Optional[ls_schemas.Attachments]` | 否 | 要添加到样例的附件。默认值：`None`。 |

## 返回值 {#returns}

`dict[str, Any]`

更新后的样例数据。
