---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/delete_project"
title: "delete_project"
qualifiedName: "langsmith.client.Client.delete_project"
descriptionZh: "从 LangSmith 删除项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5510"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

从 LangSmith 删除项目。

必须提供 `project_name` 或 `project_id`，且只能提供其中一个。

## 签名 {#signature}

```python
delete_project(
    self,
    *,
    project_name: Optional[str] = None,
    project_id: Optional[str] = None,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 要删除的项目名称。默认值：`None`。 |
| <span id="project_id"></span>`project_id` | `Optional[str]` | 否 | 要删除的项目 ID。默认值：`None`。 |

## 返回值 {#returns}

`None`

无返回值。

## 异常 {#raises}

`ValueError`：未提供项目名称或 ID，或同时提供了两者。
