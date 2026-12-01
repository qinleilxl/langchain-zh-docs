---
source: https://reference.langchain.com/python/langgraph-sdk/_async/runs/RunsClient/cancel
title: cancel
kind: method
descriptionZh: 通过 LangGraph 的异步 Python SDK 取消指定运行。
qualifiedName: langgraph_sdk._async.runs.RunsClient.cancel
version: 0.4.14
codeSource: https://github.com/langchain-ai/langgraph/blob/5847733bcb186c26b32da5cc822eaf8a89deffeb/libs/sdk-py/langgraph_sdk/_async/runs.py#L975
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/5847733bcb186c26b32da5cc822eaf8a89deffeb/libs/sdk-py/LICENSE
---

取消指定线程中的运行。上游文档字符串首句写成“获取一次运行”，但示例与源码均调用取消操作。

## 签名 {#signature}

```python
cancel(
    self,
    thread_id: str,
    run_id: str,
    *,
    wait: bool = False,
    action: CancelAction = 'interrupt',
    headers: Mapping[str, str] | None = None,
    params: QueryParamTypes | None = None,
) -> None
```

## 说明 {#description}

**使用示例**

```python
client = get_client(url="http://localhost:2024")
await client.runs.cancel(
    thread_id="thread_id_to_cancel",
    run_id="run_id_to_cancel",
    wait=True,
    action="interrupt"
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `thread_id` | `str` | 是 | 要取消的运行所在的线程 ID。 |
| `run_id` | `str` | 是 | 要取消的运行 ID。 |
| `wait` | `bool` | 否 | 是否等待该运行结束（默认值：`False`）。 |
| `action` | `CancelAction` | 否 | 取消运行时采取的操作。可选值为 `interrupt`（中断）和 `rollback`（回滚），默认值为 `'interrupt'`。 |
| `headers` | `Mapping[str, str] \| None` | 否 | 可选：请求携带的自定义标头（默认值：`None`）。 |
| `params` | `QueryParamTypes \| None` | 否 | 可选：请求携带的查询参数（默认值：`None`）。 |

## 返回值 {#returns}

`None`

此方法没有返回值。
