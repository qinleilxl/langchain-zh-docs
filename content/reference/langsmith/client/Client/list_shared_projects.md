---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_shared_projects"
title: "list_shared_projects"
qualifiedName: "langsmith.client.Client.list_shared_projects"
descriptionZh: "列出已共享数据集关联的项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5047"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出已共享数据集关联的项目。

## 签名 {#signature}

```python
list_shared_projects(
    self,
    *,
    dataset_share_token: str,
    project_ids: Optional[list[ID_TYPE]] = None,
    name: Optional[str] = None,
    name_contains: Optional[str] = None,
    limit: Optional[int] = None,
) -> Iterator[ls_schemas.TracerSessionResult]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_share_token"></span>`dataset_share_token` | `str` | 是 | 数据集的共享令牌。 |
| <span id="project_ids"></span>`project_ids` | `Optional[list[ID_TYPE]]` | 否 | 只返回 ID 在此列表中的项目。默认值：`None`。 |
| <span id="name"></span>`name` | `Optional[str]` | 否 | 按完整项目名称筛选。默认值：`None`。 |
| <span id="name_contains"></span>`name_contains` | `Optional[str]` | 否 | 只返回名称包含此字符串的项目。默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 最多返回的项目数。默认值：`None`。 |

## 返回值 {#returns}

`Iterator[ls_schemas.TracerSessionResult]`

逐个产生符合筛选条件的共享项目。
