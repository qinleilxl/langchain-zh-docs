---
source: "https://reference.langchain.com/python/langsmith/client/Client/create_example"
title: "create_example"
kind: "method"
descriptionZh: "通过 LangSmith API 创建一条数据集样例。"
qualifiedName: "langsmith.client.Client.create_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6890"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 创建一条数据集样例。

每条样例对应数据集中的一行，包含模型或链的输入，以及预期输出或其他参考信息。

## 签名 {#signature}

```python
create_example(
    self,
    inputs: Optional[Mapping[str, Any]] = None,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    created_at: Optional[datetime.datetime] = None,
    reference_outputs: Optional[Mapping[str, Any]] = cast(Any, _UNSET),
    metadata: Optional[Mapping[str, Any]] = None,
    split: Optional[str | list[str]] = None,
    example_id: Optional[ID_TYPE] = None,
    source_run_id: Optional[ID_TYPE] = None,
    use_source_run_io: bool = False,
    use_source_run_attachments: Optional[list[str]] = None,
    attachments: Optional[ls_schemas.Attachments] = None,
    *,
    outputs: Optional[Mapping[str, Any]] = cast(Any, _UNSET),
) -> ls_schemas.Example
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="inputs"></span>`inputs` | `Optional[Mapping[str, Any]]` | 否 | 样例的输入数据。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要创建样例的数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 要创建样例的数据集名称。默认值：`None`。 |
| <span id="created_at"></span>`created_at` | `Optional[datetime.datetime]` | 否 | 样例的创建时间戳。默认值：`None`。 |
| <span id="reference_outputs"></span>`reference_outputs` | `Optional[Mapping[str, Any]]` | 否 | 样例的参考输出。默认值：`cast(Any, _UNSET)`。 |
| <span id="metadata"></span>`metadata` | `Optional[Mapping[str, Any]]` | 否 | 样例的元数据。默认值：`None`。 |
| <span id="split"></span>`split` | `Optional[str \| list[str]]` | 否 | 样例所属的一个或多个数据集划分，例如 `train`（训练集）、`test`（测试集）或 `validation`（验证集）。默认值：`None`。 |
| <span id="example_id"></span>`example_id` | `Optional[ID_TYPE]` | 否 | 要创建的样例 ID。省略时，创建样例时会自动生成 ID。默认值：`None`。 |
| <span id="source_run_id"></span>`source_run_id` | `Optional[ID_TYPE]` | 否 | 与样例关联的源运行记录 ID。默认值：`None`。 |
| <span id="use_source_run_io"></span>`use_source_run_io` | `bool` | 否 | 是否使用源运行记录的输入、输出和附件。默认值：`False`。 |
| <span id="use_source_run_attachments"></span>`use_source_run_attachments` | `Optional[list[str]]` | 否 | 指定要从源运行记录获取的附件。如果 `use_source_run_io` 为 `True`，则使用全部附件，忽略此参数。默认值：`None`。 |
| <span id="attachments"></span>`attachments` | `Optional[ls_schemas.Attachments]` | 否 | 样例的附件。默认值：`None`。 |
| <span id="outputs"></span>`outputs` | `Optional[Mapping[str, Any]]` | 否 | `reference_outputs` 的旧别名，已弃用。默认值：`cast(Any, _UNSET)`。 |

## 返回值 {#returns}

`ls_schemas.Example`

新建的样例。
