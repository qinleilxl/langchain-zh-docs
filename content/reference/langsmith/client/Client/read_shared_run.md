---
source: "https://reference.langchain.com/python/langsmith/client/Client/read_shared_run"
title: "read_shared_run"
kind: "method"
descriptionZh: "读取一条已共享的运行记录。"
qualifiedName: "langsmith.client.Client.read_shared_run"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4833"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取一条已共享的运行记录。

## 签名 {#signature}

```python
read_shared_run(
    self,
    share_token: Union[ID_TYPE, str],
    run_id: Optional[ID_TYPE] = None,
) -> ls_schemas.Run
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="share_token"></span>`share_token` | `Union[UUID, str]` | 是 | 已共享运行的共享令牌或 URL。 |
| <span id="run_id"></span>`run_id` | `Optional[Union[UUID, str]]` | 否 | 要读取的特定运行 ID。未提供时返回完整的共享运行。 默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Run`，即已共享的运行记录。

## 弃用说明 {#deprecated}

> [!WARNING]
> `read_shared_run()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.public.runs.retrieve()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-feedback#share-and-read-public-runs)。
