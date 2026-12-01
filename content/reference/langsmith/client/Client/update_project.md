---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/update_project"
title: "update_project"
qualifiedName: "langsmith.client.Client.update_project"
descriptionZh: "更新 LangSmith 项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5153"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

更新 LangSmith 项目。

## 签名 {#signature}

```python
update_project(
    self,
    project_id: ID_TYPE,
    *,
    name: Optional[str] = None,
    description: Optional[str] = None,
    metadata: Optional[dict] = None,
    project_extra: Optional[dict] = None,
    end_time: Optional[datetime.datetime] = None,
) -> ls_schemas.TracerSession
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_id"></span>`project_id` | `ID_TYPE` | 是 | 要更新的项目 ID。 |
| <span id="name"></span>`name` | `Optional[str]` | 否 | 项目的新名称。只有已设置结束时间 `end_time`，即已经完成或关闭的项目，才可以改名。默认值：`None`。 |
| <span id="description"></span>`description` | `Optional[str]` | 否 | 项目的新说明。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict]` | 否 | 与项目关联的附加元数据。默认值：`None`。 |
| <span id="project_extra"></span>`project_extra` | `Optional[dict]` | 否 | 项目的补充信息。默认值：`None`。 |
| <span id="end_time"></span>`end_time` | `Optional[datetime.datetime]` | 否 | 项目完成的时间。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.TracerSession`

更新后的项目。
