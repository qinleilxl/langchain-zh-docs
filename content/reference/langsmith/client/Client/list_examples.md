---
source: "https://reference.langchain.com/python/langsmith/client/Client/list_examples"
title: "list_examples"
kind: "method"
descriptionZh: "获取指定数据集中的样例。"
qualifiedName: "langsmith.client.Client.list_examples"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7042"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

获取指定数据集中的样例。

## 签名 {#signature}

```python
list_examples(
    self,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    example_ids: Optional[Sequence[ID_TYPE]] = None,
    as_of: Optional[Union[datetime.datetime, str]] = None,
    splits: Optional[Sequence[str]] = None,
    inline_s3_urls: bool = True,
    *,
    offset: int = 0,
    limit: Optional[int] = None,
    metadata: Optional[dict] = None,
    filter: Optional[str] = None,
    include_attachments: bool = False,
    select: Optional[Sequence[str]] = None,
    exclude_default_fields: bool = False,
    **kwargs: Any,
) -> Iterator[ls_schemas.Example]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 按数据集 ID 筛选。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 按数据集名称筛选。默认值：`None`。 |
| <span id="example_ids"></span>`example_ids` | `Optional[Sequence[ID_TYPE]]` | 否 | 按样例 ID 列表筛选。默认值：`None`。 |
| <span id="as_of"></span>`as_of` | `Optional[Union[datetime.datetime, str]]` | 否 | 要查询的数据集版本，可以传入版本标签或时间戳。只返回该版本中已存在的样例。默认值：`None`。 |
| <span id="splits"></span>`splits` | `Optional[Sequence[str]]` | 否 | 要查询的数据集划分列表，例如 `train`（训练集）、`test`（测试集）或 `validation`（验证集）。只返回属于指定划分的样例。默认值：`None`。 |
| <span id="inline_s3_urls"></span>`inline_s3_urls` | `bool` | 否 | 是否将 S3 URL 内联到结果中。默认值：`True`。 |
| <span id="offset"></span>`offset` | `int` | 否 | 开始读取的偏移量。默认值：`0`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 返回的样例数量上限。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `Optional[dict]` | 否 | 用于筛选样例的元数据字典。默认值：`None`。 |
| <span id="filter"></span>`filter` | `Optional[str]` | 否 | 用于筛选样例的结构化表达式字符串。默认值：`None`。 |
| <span id="include_attachments"></span>`include_attachments` | `bool` | 否 | 是否在响应中包含附件。默认值：`False`。 |
| <span id="select"></span>`select` | `Optional[Sequence[str]]` | 否 | 要在每条样例中返回的字段，例如 `id` 或 `outputs`。默认值：`None`。 |
| <span id="exclude_default_fields"></span>`exclude_default_fields` | `bool` | 否 | 为 `True` 时，仅返回 `select` 指定的字段及 `id`。其他默认字段（`created_at`、`modified_at`、`inputs`、`name`、`dataset_id`）必须显式选择才会返回。如果需要读取 `Example.url`，请在 `select` 中包含 `dataset_id`。默认值：`False`。 |
| <span id="kwargs"></span><span id="**kwargs"></span>`**kwargs` | `Any` | 否 | 忽略其他关键字参数。 |

## 返回值 {#returns}

`Iterator[ls_schemas.Example]`

返回一个迭代器，逐条生成符合条件的样例。

## 示例 {#examples}

### 列出数据集中的所有样例 {#example-1}

```python
from langsmith import Client

client = Client()

# By Dataset ID
examples = client.list_examples(dataset_id="c9ace0d8-a82c-4b6c-13d2-83401d68e9ab")
# By Dataset Name
examples = client.list_examples(dataset_name="My Test Dataset")
```

### 按样例 ID 列出样例 {#example-2}

```python
example_ids = [
    "734fc6a0-c187-4266-9721-90b7a025751a",
    "d6b4c1b9-6160-4d63-9b61-b034c585074f",
    "4d31df4e-f9c3-4a6e-8b6c-65701c2fed13",
]
examples = client.list_examples(example_ids=example_ids)
```

### 按元数据筛选样例 {#example-3}

```python
examples = client.list_examples(dataset_name=dataset_name, metadata={"foo": "bar"})
```

### 使用结构化表达式筛选样例 {#example-4}

```python
examples = client.list_examples(
    dataset_name=dataset_name,
    filter='and(not(has(metadata, \'{"foo": "bar"}\')), exists(metadata, "tenant_id"))',
)
```
