---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/create_project"
title: "create_project"
qualifiedName: "langsmith.client.Client.create_project"
descriptionZh: "通过 LangSmith API 创建项目。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5080"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 创建项目。

## 签名 {#signature}

```python
create_project(
    self,
    project_name: str,
    *,
    description: Optional[str] = None,
    metadata: Optional[dict] = None,
    upsert: bool = False,
    project_extra: Optional[dict] = None,
    reference_dataset_id: Optional[ID_TYPE] = None,
    num_examples: Optional[int] = None,
    num_repetitions: Optional[int] = None,
    evaluator_keys: Optional[list[str]] = None,
    tag_value_ids: Optional[list[ID_TYPE]] = None,
) -> ls_schemas.TracerSession
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_name"></span>`project_name` | `str` | 是 | 项目名称。 |
| <span id="project_extra"></span>`project_extra` | `Optional[dict]` | 否 | 项目的补充信息。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict]` | 否 | 与项目关联的附加元数据。默认值：`None`。 |
| <span id="description"></span>`description` | `Optional[str]` | 否 | 项目说明。默认值：`None`。 |
| <span id="upsert"></span>`upsert` | `bool` | 否 | 项目已经存在时，是否更新现有项目。默认值：`False`。 |
| <span id="reference_dataset_id"></span>`reference_dataset_id` | `Optional[ID_TYPE]` | 否 | 要与项目关联的参考数据集 ID。默认值：`None`。 |
| <span id="num_examples"></span>`num_examples` | `Optional[int]` | 否 | 预计要在这个项目中运行的样例数。后端用它计算实验进度。该字段只随请求发送，响应中不包含它。默认值：`None`。 |
| <span id="num_repetitions"></span>`num_repetitions` | `Optional[int]` | 否 | 每个样例的重复运行次数。后端将它与 `num_examples` 结合，计算预期运行总数并跟踪实验进度。该字段只随请求发送。默认值：`None`。 |
| <span id="evaluator_keys"></span>`evaluator_keys` | `Optional[list[str]]` | 否 | 逐条运行的评估器所生成的反馈键。后端用这些键分别显示每个评估器的进度。该字段只随请求发送。默认值：`None`。 |
| <span id="tag_value_ids"></span>`tag_value_ids` | `Optional[list[ID_TYPE]]` | 否 | 在创建项目时应用的标签值 ID 列表。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.TracerSession`

创建的项目。
