---
source: "https://reference.langchain.com/python/langsmith/client/Client/read_thread"
title: "read_thread"
kind: "method"
descriptionZh: "读取单个线程中的运行记录。"
qualifiedName: "langsmith.client.Client.read_thread"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4147"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取单个线程中的运行记录。

## 签名 {#signature}

```python
read_thread(
    self,
    *,
    thread_id: str,
    project_id: Optional[Union[ID_TYPE, Sequence[ID_TYPE]]] = None,
    project_name: Optional[Union[str, Sequence[str]]] = None,
    is_root: bool = True,
    limit: Optional[int] = None,
    select: Optional[Sequence[str]] = None,
    filter: Optional[str] = None,
    order: Literal['asc', 'desc'] = 'asc',
    **kwargs: Any,
) -> Iterator[ls_schemas.Run]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="thread_id"></span>`thread_id` | `str` | 是 | 线程 ID。 |
| <span id="project_id"></span>`project_id` | `Optional[Union[ID_TYPE, Sequence[ID_TYPE]]]` | 否 | 项目 ID，可以传一个或多个。未使用 `project_name` 时必须提供。 默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `Optional[Union[str, Sequence[str]]]` | 否 | 项目名称，可以传一个或多个。未使用 `project_id` 时必须提供。 默认值：`None`。 |
| <span id="is_root"></span>`is_root` | `bool` | 否 | 若为 `True`，只返回根运行。 默认值：`True`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 返回的运行条数上限。 默认值：`None`。 |
| <span id="select"></span>`select` | `Optional[Sequence[str]]` | 否 | 要选择的字段。 默认值：`None`。 |
| <span id="filter"></span>`filter` | `Optional[str]` | 否 | 附加筛选表达式。 默认值：`None`。 |
| <span id="order"></span>`order` | `Literal['asc', 'desc']` | 否 | 返回运行的排序方式，例如 `"asc"` 表示按时间先后排列。 默认值：`'asc'`。 |
| <span id="**kwargs"></span><span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给运行查询的其他参数。 |

## 产出值 {#yields}

逐条产出线程中的 `ls_schemas.Run` 记录。

## 弃用说明 {#deprecated}

> [!WARNING]
> `read_thread()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.threads.list_traces()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-threads#threads-list-traces)。
