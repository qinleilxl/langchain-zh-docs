---
source: "https://reference.langchain.com/python/langsmith/client/Client/share_run"
title: "share_run"
kind: "method"
descriptionZh: "获取某次运行的共享链接。"
qualifiedName: "langsmith.client.Client.share_run"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4721"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

获取某次运行的共享链接。

## 签名 {#signature}

```python
share_run(
    self,
    run_id: ID_TYPE,
    *,
    share_id: Optional[ID_TYPE] = None,
) -> str
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="run_id"></span>`run_id` | `Union[UUID, str]` | 是 | 要共享的运行 ID。 |
| <span id="share_id"></span>`share_id` | `Optional[Union[UUID, str]]` | 否 | 可自定义的共享 ID。未提供时，会生成随机 UUID。 默认值：`None`。 |

## 返回值 {#returns}

`str`，即已共享运行的 URL。

## 弃用说明 {#deprecated}

> [!WARNING]
> `share_run()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.runs.share.create()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-feedback#share-and-read-public-runs)。
