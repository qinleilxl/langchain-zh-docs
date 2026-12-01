---
source: "https://reference.langchain.com/python/langsmith/client/Client/create_examples"
title: "create_examples"
kind: "method"
descriptionZh: "在数据集中批量创建样例。"
qualifiedName: "langsmith.client.Client.create_examples"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6661"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

在数据集中批量创建样例。

## 签名 {#signature}

```python
create_examples(
    self,
    *,
    dataset_name: Optional[str] = None,
    dataset_id: Optional[ID_TYPE] = None,
    examples: Optional[Sequence[ls_schemas.ExampleCreate | dict]] = None,
    dangerously_allow_filesystem: bool = False,
    max_concurrency: Annotated[int, Field(ge=1, le=3)] = 1,
    **kwargs: Any,
) -> ls_schemas.UpsertExamplesResponse | dict[str, Any]
```

## 说明 {#description}

> [!WARNING]
> **`langsmith` 0.3.11 行为变更。** 建议使用 `examples`：每个元素就是一条完整的样例。旧方式通过 `inputs`、`reference_outputs` 等多个参数分别传入样例的各项数据。此版本起也支持创建带附件的样例。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 目标数据集的名称。与 `dataset_id` 二选一。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 目标数据集的 ID。与 `dataset_name` 二选一。默认值：`None`。 |
| <span id="examples"></span>`examples` | `Optional[Sequence[ls_schemas.ExampleCreate \| dict]]` | 否 | 要创建的样例序列。每个元素包含一条样例的完整数据。默认值：`None`。 |
| <span id="dangerously_allow_filesystem"></span>`dangerously_allow_filesystem` | `bool` | 否 | 是否允许从本地文件系统读取并上传附件。默认值：`False`。 |
| <span id="max_concurrency"></span>`max_concurrency` | `Annotated[int, Field(ge=1, le=3)]` | 否 | 并行上传的批次数上限，取值为 `1` 至 `3`。默认值：`1`。 |
| <span id="kwargs"></span><span id="**kwargs"></span>`**kwargs` | `Any` | 否 | 旧版关键字参数。提供 `examples` 时，不要同时传入这些参数。详见[旧版关键字参数](#legacy-keyword-arguments)。 |

### 旧版关键字参数 {#legacy-keyword-arguments}

- `inputs`（`Sequence[Mapping[str, Any]]`）：各样例的输入数据。
- `reference_outputs`（`Optional[Sequence[Optional[Mapping[str, Any]]]]`）：各样例的参考输出。
- `outputs`（`Optional[Sequence[Optional[Mapping[str, Any]]]]`）：`reference_outputs` 的旧别名，已弃用。
- `metadata`（`Optional[Sequence[Optional[Mapping[str, Any]]]]`）：各样例的元数据。
- `splits`（`Optional[Sequence[Optional[str | List[str]]]]`）：各样例所属的数据集划分，例如 `train`、`test` 或 `validation`。
- `source_run_ids`（`Optional[Sequence[Optional[Union[UUID, str]]]]`）：与各样例关联的源运行记录 ID。
- `ids`（`Optional[Sequence[Union[UUID, str]]]`）：各样例的 ID。

## 返回值 {#returns}

`ls_schemas.UpsertExamplesResponse | dict[str, Any]`

LangSmith 返回的 JSON 数据，包含 `count`（创建数量）和 `example_ids`（样例 ID 列表）。

## 异常 {#raises}

如果传入非空的 `examples`，又同时提供旧版关键字参数，则抛出 `ValueError`。

## 示例 {#usage-examples}

```python
from langsmith import Client

client = Client()

dataset = client.create_dataset("agent-qa")

examples = [
    {
        "inputs": {"question": "what's an agent"},
        "reference_outputs": {"answer": "an agent is..."},
        "metadata": {"difficulty": "easy"},
    },
    {
        "inputs": {"question": "can you explain the agent architecture in this diagram?"},
        "reference_outputs": {"answer": "this diagram shows..."},
        "attachments": {"diagram": {"mime_type": "image/png", "data": b"..."}},
        "metadata": {"difficulty": "medium"},
    },
    # more examples...
]

response = client.create_examples(dataset_name="agent-qa", examples=examples)
# -> {"example_ids": [...
```
