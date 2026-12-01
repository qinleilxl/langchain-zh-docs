---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/upload_dataframe"
title: "upload_dataframe"
qualifiedName: "langsmith.client.Client.upload_dataframe"
descriptionZh: "将 DataFrame 中的每一行作为独立样例上传到 LangSmith。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L2214"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

将 DataFrame 中的每一行作为独立样例上传到 LangSmith。

## 签名 {#signature}

```python
upload_dataframe(
    self,
    df: pd.DataFrame,
    name: str,
    input_keys: Sequence[str],
    output_keys: Sequence[str],
    *,
    description: Optional[str] = None,
    data_type: Optional[ls_schemas.DataType] = ls_schemas.DataType.kv,
) -> ls_schemas.Dataset
```

## 说明 {#description}

**示例**

```python
from langsmith import Client
import os
import pandas as pd

client = Client()

df = pd.read_parquet("path/to/your/myfile.parquet")
input_keys = ["column1", "column2"]  # replace with your input column names
output_keys = ["output1", "output2"]  # replace with your output column names

dataset = client.upload_dataframe(
    df=df,
    input_keys=input_keys,
    output_keys=output_keys,
    name="My Parquet Dataset",
    description="Dataset created from a parquet file",
    data_type="kv",  # The default
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="df"></span>`df` | `pd.DataFrame` | 是 | 要上传的 pandas DataFrame。 |
| <span id="name"></span>`name` | `str` | 是 | 数据集名称。 |
| <span id="input_keys"></span>`input_keys` | `Sequence[str]` | 是 | 用作样例输入的列名。 |
| <span id="output_keys"></span>`output_keys` | `Sequence[str]` | 是 | 用作样例输出的列名。 |
| <span id="description"></span>`description` | `Optional[str]` | 否 | 数据集说明。默认值：`None`。 |
| <span id="data_type"></span>`data_type` | `Optional[ls_schemas.DataType]` | 否 | 数据集的类型。默认值：`ls_schemas.DataType.kv`。 |

## 返回值 {#returns}

`ls_schemas.Dataset`

上传后创建的数据集。
