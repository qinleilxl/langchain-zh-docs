---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/aread_project"
title: "aread_project"
qualifiedName: "langsmith.client.Client.aread_project"
descriptionZh: "通过 LangSmith API 异步读取项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5260"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 异步读取项目。

必须提供 `project_id` 或 `project_name`，且只能提供其中一个。

## 签名 {#signature}

```python
aread_project(
    self,
    *,
    project_id: Optional[str] = None,
    project_name: Optional[str] = None,
    include_stats: bool = False,
) -> ls_schemas.TracerSessionResult
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_id"></span>`project_id` | `Optional[str]` | 否 | 要读取的项目 ID。默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 要读取的项目名称。默认值：`None`。 |
| <span id="include_stats"></span>`include_stats` | `bool` | 否 | 响应中是否包含项目的汇总统计数据。默认值：`False`。 |

## 返回值 {#returns}

`ls_schemas.TracerSessionResult`

查询到的项目。
