---
source: "https://reference.langchain.com/python/langsmith/client/Client/read_run"
title: "read_run"
kind: "method"
descriptionZh: "读取一条 LangSmith 运行记录。"
qualifiedName: "langsmith.client.Client.read_run"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4062"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取一条 LangSmith 运行记录。

## 签名 {#signature}

```python
read_run(
    self,
    run_id: ID_TYPE,
    load_child_runs: bool = False,
    *,
    project_id: Optional[ID_TYPE] = None,
    start_time: Optional[datetime.datetime] = None,
) -> ls_schemas.Run
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="run_id"></span>`run_id` | `Union[UUID, str]` | 是 | 要读取的运行 ID。 |
| <span id="load_child_runs"></span>`load_child_runs` | `bool, default=False` | 否 | 是否同时加载嵌套子运行。此选项已弃用，将在后续版本移除。在仅使用 SmithDB（不支持 ClickHouse 查询）的后端中，开启此选项会抛出异常，且不会加载子运行。 默认值：`False`。 |
| <span id="project_id"></span>`project_id` | `Optional[Union[UUID, str]]` | 否 | 所属项目（会话）的 ID。仅使用 SmithDB（不支持 ClickHouse 查询）的后端要求提供此参数。 默认值：`None`。 |
| <span id="start_time"></span>`start_time` | `Optional[datetime]` | 否 | 运行开始时间。仅使用 SmithDB（不支持 ClickHouse 查询）的后端要求提供此参数。 默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Run`，从 LangSmith API 读取的运行记录。

## 弃用说明 {#deprecated}

> [!WARNING]
> `read_run()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.runs.retrieve()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-runs#runs-retrieve)。
