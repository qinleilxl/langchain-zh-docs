---
source: "https://reference.langchain.com/python/langsmith/client/Client/create_llm_example"
title: "create_llm_example"
kind: "method"
descriptionZh: "向 LLM 类型的数据集添加一条样例。"
qualifiedName: "langsmith.client.Client.create_llm_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6077"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

向 LLM 类型的数据集添加一条样例。

## 签名 {#signature}

```python
create_llm_example(
    self,
    prompt: str,
    generation: Optional[str] = None,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    created_at: Optional[datetime.datetime] = None,
) -> ls_schemas.Example
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prompt"></span>`prompt` | `str` | 是 | 样例的输入提示词。 |
| <span id="generation"></span>`generation` | `Optional[str]` | 否 | 样例的生成结果。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集的 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集的名称。默认值：`None`。 |
| <span id="created_at"></span>`created_at` | `Optional[datetime.datetime]` | 否 | 样例的创建时间戳。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Example`

新建的样例。
