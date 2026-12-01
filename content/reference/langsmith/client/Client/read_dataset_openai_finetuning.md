---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/read_dataset_openai_finetuning"
title: "read_dataset_openai_finetuning"
qualifiedName: "langsmith.client.Client.read_dataset_openai_finetuning"
descriptionZh: "以 OpenAI 微调所用的 JSONL 格式下载数据集，并将其解析为字典列表。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5748"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

以 OpenAI 微调所用的 JSONL 格式下载数据集，并将其解析为字典列表。

必须提供 `dataset_id` 或 `dataset_name`。

## 签名 {#signature}

```python
read_dataset_openai_finetuning(
    self,
    dataset_id: Optional[ID_TYPE] = None,
    *,
    dataset_name: Optional[str] = None,
) -> list
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 要下载的数据集 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 要下载的数据集名称。默认值：`None`。 |

## 返回值 {#returns}

`list`

以字典列表形式返回的数据集。

## 异常 {#raises}

`ValueError`：既没有提供 `dataset_id`，也没有提供 `dataset_name`。
