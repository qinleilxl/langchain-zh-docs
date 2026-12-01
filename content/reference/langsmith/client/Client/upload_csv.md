---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/upload_csv"
title: "upload_csv"
qualifiedName: "langsmith.client.Client.upload_csv"
descriptionZh: "通过 LangSmith API 上传 CSV 文件。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L2274"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 上传 CSV 文件。

## 签名 {#signature}

```python
upload_csv(
    self,
    csv_file: Union[str, tuple[str, io.BytesIO], tuple[str, io.BytesIO, str]],
    input_keys: Sequence[str],
    output_keys: Sequence[str],
    *,
    name: Optional[str] = None,
    description: Optional[str] = None,
    data_type: Optional[ls_schemas.DataType] = ls_schemas.DataType.kv,
) -> ls_schemas.Dataset
```

## 说明 {#description}

**示例**

```python
from langsmith import Client
import os

client = Client()

csv_file = "path/to/your/myfile.csv"
input_keys = ["column1", "column2"]  # replace with your input column names
output_keys = ["output1", "output2"]  # replace with your output column names

dataset = client.upload_csv(
    csv_file=csv_file,
    input_keys=input_keys,
    output_keys=output_keys,
    name="My CSV Dataset",
    description="Dataset created from a CSV file",
    data_type="kv",  # The default
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="csv_file"></span>`csv_file` | `Union[str, tuple[str, io.BytesIO], tuple[str, io.BytesIO, str]]` | 是 | 要上传的 CSV 文件。传入字符串时，它表示文件路径。也可以传入包含文件名和 `BytesIO` 对象的元组，第三项可指定 MIME 类型，省略时使用 `text/csv`。 |
| <span id="input_keys"></span>`input_keys` | `Sequence[str]` | 是 | 用作样例输入的列名。 |
| <span id="output_keys"></span>`output_keys` | `Sequence[str]` | 是 | 用作样例输出的列名。 |
| <span id="name"></span>`name` | `Optional[str]` | 否 | 数据集名称。默认值：`None`。 |
| <span id="description"></span>`description` | `Optional[str]` | 否 | 数据集说明。默认值：`None`。 |
| <span id="data_type"></span>`data_type` | `Optional[ls_schemas.DataType]` | 否 | 数据集的类型。默认值：`ls_schemas.DataType.kv`。 |

## 返回值 {#returns}

`ls_schemas.Dataset`

上传后创建的数据集。

## 异常 {#raises}

`ValueError`：`csv_file` 不是字符串或元组，或者数据集已存在。
