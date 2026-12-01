---
source: "https://reference.langchain.com/python/langsmith/client/Client/list_runs"
title: "list_runs"
kind: "method"
descriptionZh: "列出符合条件的 LangSmith 运行记录。"
qualifiedName: "langsmith.client.Client.list_runs"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4218"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出符合条件的 LangSmith 运行记录。

## 签名 {#signature}

```python
list_runs(
    self,
    *,
    project_id: Optional[Union[ID_TYPE, Sequence[ID_TYPE]]] = None,
    project_name: Optional[Union[str, Sequence[str]]] = None,
    run_type: Optional[str] = None,
    trace_id: Optional[ID_TYPE] = None,
    reference_example_id: Optional[ID_TYPE] = None,
    query: Optional[str] = None,
    filter: Optional[str] = None,
    trace_filter: Optional[str] = None,
    tree_filter: Optional[str] = None,
    is_root: Optional[bool] = None,
    parent_run_id: Optional[ID_TYPE] = None,
    start_time: Optional[datetime.datetime] = None,
    error: Optional[bool] = None,
    run_ids: Optional[Sequence[ID_TYPE]] = None,
    select: Optional[Sequence[str]] = None,
    limit: Optional[int] = None,
    **kwargs: Any,
) -> Iterator[ls_schemas.Run]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_id"></span>`project_id` | `Optional[Union[ID_TYPE, Sequence[ID_TYPE]]]` | 否 | 用于筛选的项目 ID，可以传一个或多个。 默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `Optional[Union[str, Sequence[str]]]` | 否 | 用于筛选的项目名称，可以传一个或多个。 默认值：`None`。 |
| <span id="run_type"></span>`run_type` | `Optional[str]` | 否 | 用于筛选的运行类型。 默认值：`None`。 |
| <span id="trace_id"></span>`trace_id` | `Optional[ID_TYPE]` | 否 | 用于筛选的链路 ID。 默认值：`None`。 |
| <span id="reference_example_id"></span>`reference_example_id` | `Optional[ID_TYPE]` | 否 | 用于筛选的参考样例 ID。 默认值：`None`。 |
| <span id="query"></span>`query` | `Optional[str]` | 否 | 用于筛选的查询字符串。 默认值：`None`。 |
| <span id="filter"></span>`filter` | `Optional[str]` | 否 | 应用于运行的筛选表达式。 默认值：`None`。 |
| <span id="trace_filter"></span>`trace_filter` | `Optional[str]` | 否 | 应用于链路树中根运行的筛选条件。与常规 `filter` 参数结合使用，可按同条链路中根运行的属性筛选运行。 默认值：`None`。 |
| <span id="tree_filter"></span>`tree_filter` | `Optional[str]` | 否 | 应用于链路树中其他运行的筛选条件，包括同级运行和子运行。与常规 `filter` 参数结合使用，可按链路中其他任意运行的属性筛选。 默认值：`None`。 |
| <span id="is_root"></span>`is_root` | `Optional[bool]` | 否 | 按是否为根运行筛选。 默认值：`None`。 |
| <span id="parent_run_id"></span>`parent_run_id` | `Optional[ID_TYPE]` | 否 | 用于筛选的父运行 ID。 默认值：`None`。 |
| <span id="start_time"></span>`start_time` | `Optional[datetime.datetime]` | 否 | 用于筛选的开始时间。 默认值：`None`。 |
| <span id="error"></span>`error` | `Optional[bool]` | 否 | 按是否发生错误筛选。 默认值：`None`。 |
| <span id="run_ids"></span>`run_ids` | `Optional[Sequence[ID_TYPE]]` | 否 | 用于筛选的一组运行 ID。 默认值：`None`。 |
| <span id="select"></span>`select` | `Optional[Sequence[str]]` | 否 | 要选择的字段。 默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 返回的运行条数上限。 默认值：`None`。 |
| <span id="**kwargs"></span><span id="kwargs"></span>`**kwargs` | `Any` | 否 | 附加关键字参数。 |

## 产出值 {#yields}

逐条产出符合筛选条件的 `ls_schemas.Run` 记录。

## 弃用说明 {#deprecated}

> [!WARNING]
> `list_runs()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.runs.query()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-query-runs#runs-query)。
