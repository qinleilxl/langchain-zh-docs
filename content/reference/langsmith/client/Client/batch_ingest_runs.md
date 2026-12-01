---
source: "https://reference.langchain.com/python/langsmith/client/Client/batch_ingest_runs"
title: "batch_ingest_runs"
kind: "method"
descriptionZh: "批量写入或更新 LangSmith 运行记录。"
qualifiedName: "langsmith.client.Client.batch_ingest_runs"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L3052"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

批量写入或更新 LangSmith 运行记录。

## 签名 {#signature}

```python
batch_ingest_runs(
    self,
    create: Optional[Sequence[Union[ls_schemas.Run, ls_schemas.RunLikeDict, dict]]] = None,
    update: Optional[Sequence[Union[ls_schemas.Run, ls_schemas.RunLikeDict, dict]]] = None,
) -> None
```

## 说明 {#description}

> [!NOTE]
> 运行对象必须包含 `dotted_order` 和 `trace_id` 字段，API 才会接受。

## 示例 {#examples}

```python
from langsmith import Client
import datetime
from uuid import uuid4

client = Client()
_session = "__test_batch_ingest_runs"
trace_id = uuid4()
trace_id_2 = uuid4()
run_id_2 = uuid4()
current_time = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
later_time = (datetime.datetime.now(datetime.timezone.utc) + timedelta(seconds=1)).strftime(
    "%Y%m%dT%H%M%S%fZ"
)

runs_to_create = [
    {
        "id": str(trace_id),
        "session_name": _session,
        "name": "run 1",
        "run_type": "chain",
        "dotted_order": f"{current_time}{str(trace_id)}",
        "trace_id": str(trace_id),
        "inputs": {"input1": 1, "input2": 2},
        "outputs": {"output1": 3, "output2": 4},
    },
    {
        "id": str(trace_id_2),
        "session_name": _session,
        "name": "run 3",
        "run_type": "chain",
        "dotted_order": f"{current_time}{str(trace_id_2)}",
        "trace_id": str(trace_id_2),
        "inputs": {"input1": 1, "input2": 2},
        "error": "error",
    },
    {
        "id": str(run_id_2),
        "session_name": _session,
        "name": "run 2",
        "run_type": "chain",
        "dotted_order": f"{current_time}{str(trace_id)}.{later_time}{str(run_id_2)}",
        "trace_id": str(trace_id),
        "parent_run_id": str(trace_id),
        "inputs": {"input1": 5, "input2": 6},
    },
]
runs_to_update = [
    {
        "id": str(run_id_2),
        "dotted_order": f"{current_time}{str(trace_id)}.{later_time}{str(run_id_2)}",
        "trace_id": str(trace_id),
        "parent_run_id": str(trace_id),
        "outputs": {"output1": 4, "output2": 5},
    },
]

client.batch_ingest_runs(create=runs_to_create, update=runs_to_update)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="create"></span>`create` | `Optional[Sequence[Union[Run, RunLikeDict]]]` | 否 | 要创建的运行，由 `Run` 对象或等效字典组成。 默认值：`None`。 |
| <span id="update"></span>`update` | `Optional[Sequence[Union[Run, RunLikeDict]]]` | 否 | 要更新的已有运行，由 `Run` 对象或等效字典组成。 默认值：`None`。 |

## 返回值 {#returns}

`None`。
