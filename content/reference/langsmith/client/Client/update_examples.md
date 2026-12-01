---
source: "https://reference.langchain.com/python/langsmith/client/Client/update_examples"
title: "update_examples"
kind: "method"
descriptionZh: "批量更新多条样例。"
qualifiedName: "langsmith.client.Client.update_examples"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7245"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

批量更新多条样例。

待更新的样例应属于同一个数据集。

## 签名 {#signature}

```python
update_examples(
    self,
    *,
    dataset_name: str | None = None,
    dataset_id: ID_TYPE | None = None,
    updates: Optional[Sequence[ls_schemas.ExampleUpdate | dict]] = None,
    dangerously_allow_filesystem: bool = False,
    **kwargs: Any,
) -> dict[str, Any]
```

## 说明 {#description}

> [!WARNING]
> **`langsmith` 0.3.9 行为变更。** 当前版本用 `updates` 批量更新样例，也兼容旧版关键字参数；两种传参方式不能同时使用。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_name"></span>`dataset_name` | `str \| None` | 否 | 目标数据集的名称。与 `dataset_id` 二选一。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `ID_TYPE \| None` | 否 | 目标数据集的 ID。与 `dataset_name` 二选一。默认值：`None`。 |
| <span id="updates"></span>`updates` | `Optional[Sequence[ls_schemas.ExampleUpdate \| dict]]` | 否 | 要对样例应用的更新序列。仅覆盖显式指定的字段，其余字段保持原样。默认值：`None`。 |
| <span id="dangerously_allow_filesystem"></span>`dangerously_allow_filesystem` | `bool` | 否 | 是否允许使用本地文件系统路径指定附件。默认值：`False`。 |
| <span id="kwargs"></span><span id="**kwargs"></span>`**kwargs` | `Any` | 否 | 旧版关键字参数。提供 `updates` 时，不要同时传入这些参数。详见[旧版关键字参数](#legacy-keyword-arguments)。 |

### 旧版关键字参数 {#legacy-keyword-arguments}

- `example_ids`（`Sequence[UUID | str]`）：要更新的各样例的 ID。
- `inputs`（`Sequence[dict | None] | None`）：各样例的新输入。
- `outputs`（`Sequence[dict | None] | None`）：各样例的新输出。
- `metadata`（`Sequence[dict | None] | None`）：各样例的新元数据。
- `splits`（`Sequence[str | list[str] | None] | None`）：各样例新的数据集划分，例如 `train`、`test` 或 `validation`。
- `attachments_operations`（`Sequence[AttachmentsOperations | None] | None`）：要对各样例的附件执行的操作。
- `dataset_ids`（`Sequence[UUID | str] | None`）：要将各样例移入的数据集 ID。

## 返回值 {#returns}

`dict[str, Any]`

LangSmith 返回的 JSON 数据，包含 `message`、`count`（更新数量）和 `example_ids`（样例 ID 列表）。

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
example_ids = response["example_ids"]

updates = [
    {
        "id": example_ids[0],
        "inputs": {"question": "what isn't an agent"},
        "outputs": {"answer": "an agent is not..."},
    },
    {
        "id": example_ids[1],
        "attachments_operations": [{"rename": {"diagram": "agent_diagram"}, "retain": []}],
    },
]
response = client.update_examples(dataset_name="agent-qa", updates=updates)
# -> {"example_ids": [...
```
