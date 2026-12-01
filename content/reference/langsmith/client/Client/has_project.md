---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/has_project"
title: "has_project"
qualifiedName: "langsmith.client.Client.has_project"
descriptionZh: "检查项目是否存在。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5288"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

检查项目是否存在。

## 签名 {#signature}

```python
has_project(
    self,
    project_name: str,
    *,
    project_id: Optional[str] = None,
) -> bool
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_name"></span>`project_name` | `str` | 是 | 要检查的项目名称。 |
| <span id="project_id"></span>`project_id` | `Optional[str]` | 否 | 项目 ID。此版本虽然接受该参数，但实际只按 `project_name` 查询。默认值：`None`。 |

## 返回值 {#returns}

`bool`

项目存在时返回 `True`，查不到项目时返回 `False`。
