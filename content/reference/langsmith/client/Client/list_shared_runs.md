---
source: "https://reference.langchain.com/python/langsmith/client/Client/list_shared_runs"
title: "list_shared_runs"
kind: "method"
descriptionZh: "列出已共享的运行记录。"
qualifiedName: "langsmith.client.Client.list_shared_runs"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4868"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出已共享的运行记录。

## 签名 {#signature}

```python
list_shared_runs(
    self,
    share_token: Union[ID_TYPE, str],
    run_ids: Optional[list[str]] = None,
) -> Iterator[ls_schemas.Run]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="share_token"></span>`share_token` | `Union[UUID, str]` | 是 | 已共享运行的共享令牌或 URL。 |
| <span id="run_ids"></span>`run_ids` | `Optional[List[str]]` | 否 | 用于筛选结果的一组运行 ID。 默认值：`None`。 |

## 产出值 {#yields}

逐条产出符合条件的共享 `ls_schemas.Run` 记录。

## 弃用说明 {#deprecated}

> [!WARNING]
> `list_shared_runs()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.public.runs.query()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-feedback#share-and-read-public-runs)。
