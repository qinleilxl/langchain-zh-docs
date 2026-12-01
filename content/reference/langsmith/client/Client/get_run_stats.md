---
source: "https://reference.langchain.com/python/langsmith/client/Client/get_run_stats"
title: "get_run_stats"
kind: "method"
descriptionZh: "获取符合查询条件的运行汇总统计。"
qualifiedName: "langsmith.client.Client.get_run_stats"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4550"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

获取符合查询条件的运行汇总统计。

## 签名 {#signature}

```python
get_run_stats(
    self,
    *,
    id: Optional[list[ID_TYPE]] = None,
    trace: Optional[ID_TYPE] = None,
    parent_run: Optional[ID_TYPE] = None,
    run_type: Optional[str] = None,
    project_names: Optional[list[str]] = None,
    project_ids: Optional[list[ID_TYPE]] = None,
    reference_example_ids: Optional[list[ID_TYPE]] = None,
    start_time: Optional[str] = None,
    end_time: Optional[str] = None,
    error: Optional[bool] = None,
    query: Optional[str] = None,
    filter: Optional[str] = None,
    trace_filter: Optional[str] = None,
    tree_filter: Optional[str] = None,
    is_root: Optional[bool] = None,
    data_source_type: Optional[str] = None,
) -> dict[str, Any]
```

## 说明 {#description}

查询参数与 [`list_runs()`](https://reference.langchain.com/python/langsmith/client/Client/list_runs) 类似，统计仅基于匹配的运行。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="id"></span>`id` | `Optional[List[Union[UUID, str]]]` | 否 | 用于筛选的一组运行 ID。 默认值：`None`。 |
| <span id="trace"></span>`trace` | `Optional[Union[UUID, str]]` | 否 | 用于筛选的链路 ID。 默认值：`None`。 |
| <span id="parent_run"></span>`parent_run` | `Optional[Union[UUID, str]]` | 否 | 用于筛选的父运行 ID。 默认值：`None`。 |
| <span id="run_type"></span>`run_type` | `Optional[str]` | 否 | 用于筛选的运行类型。 默认值：`None`。 |
| <span id="project_names"></span>`project_names` | `Optional[List[str]]` | 否 | 用于筛选的一组项目名称。 默认值：`None`。 |
| <span id="project_ids"></span>`project_ids` | `Optional[List[Union[UUID, str]]]` | 否 | 用于筛选的一组项目 ID。 默认值：`None`。 |
| <span id="reference_example_ids"></span>`reference_example_ids` | `Optional[List[Union[UUID, str]]]` | 否 | 用于筛选的一组参考样例 ID。 默认值：`None`。 |
| <span id="start_time"></span>`start_time` | `Optional[str]` | 否 | 用于筛选的开始时间。 默认值：`None`。 |
| <span id="end_time"></span>`end_time` | `Optional[str]` | 否 | 用于筛选的结束时间。 默认值：`None`。 |
| <span id="error"></span>`error` | `Optional[bool]` | 否 | 按是否发生错误筛选。 默认值：`None`。 |
| <span id="query"></span>`query` | `Optional[str]` | 否 | 用于筛选的查询字符串。 默认值：`None`。 |
| <span id="filter"></span>`filter` | `Optional[str]` | 否 | 用于筛选的表达式。 默认值：`None`。 |
| <span id="trace_filter"></span>`trace_filter` | `Optional[str]` | 否 | 应用于链路根运行的筛选表达式。 默认值：`None`。 |
| <span id="tree_filter"></span>`tree_filter` | `Optional[str]` | 否 | 应用于链路树上其他运行的筛选表达式。 默认值：`None`。 |
| <span id="is_root"></span>`is_root` | `Optional[bool]` | 否 | 按是否为根运行筛选。 默认值：`None`。 |
| <span id="data_source_type"></span>`data_source_type` | `Optional[str]` | 否 | 用于筛选的数据源类型。 默认值：`None`。 |

## 返回值 {#returns}

`dict[str, Any]`，包含运行统计信息。
