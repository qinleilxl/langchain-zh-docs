---
source: "https://reference.langchain.com/python/langsmith/client/Client/list_threads"
title: "list_threads"
kind: "method"
descriptionZh: "列出线程并读取每个线程中的运行记录。"
qualifiedName: "langsmith.client.Client.list_threads"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4417"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出线程并读取每个线程中的运行记录。

## 签名 {#signature}

```python
list_threads(
    self,
    *,
    project_id: Optional[ID_TYPE] = None,
    project_name: Optional[str] = None,
    limit: Optional[int] = None,
    offset: int = 0,
    filter: Optional[str] = None,
    start_time: Optional[datetime.datetime] = None,
) -> list[ListThreadsItem]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_id"></span>`project_id` | `Optional[ID_TYPE]` | 否 | 项目（会话）ID。 默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 项目名称，可替代 `project_id`。 默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 返回的线程数上限。默认值 `None` 表示不限。 |
| <span id="offset"></span>`offset` | `int` | 否 | 线程列表的分页偏移量。 默认值：`0`。 |
| <span id="filter"></span>`filter` | `Optional[str]` | 否 | 对线程及运行应用的可选筛选表达式。 默认值：`None`。 |
| <span id="start_time"></span>`start_time` | `Optional[datetime.datetime]` | 否 | 只包含从该时间开始的运行。省略时从一天前开始查询。 默认值：`None`。 |

## 返回值 {#returns}

`list[ListThreadsItem]`。每项包含 `thread_id`、`runs`、`count`、`min_start_time` 和 `max_start_time`。

## 弃用说明 {#deprecated}

> [!WARNING]
> `list_threads()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.threads.query()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-threads#threads-query)。
