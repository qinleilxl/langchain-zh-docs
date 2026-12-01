---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/get_test_results"
title: "get_test_results"
qualifiedName: "langsmith.client.Client.get_test_results"
descriptionZh: "读取实验中每条记录的详细结果，并整理成 pandas DataFrame。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5306"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

读取实验中每条记录的详细结果，并整理成 pandas DataFrame。

> [!NOTE]
> 此方法只读取数据库中已有的数据。评估运行结束后，结果可能不会立即写入数据库。

数值型反馈分数以平均值呈现。当前版本读取各条运行记录中已有的平均值，不会重新计算整个实验的总平均分。非数值型反馈分数不会纳入统计。

## 签名 {#signature}

```python
get_test_results(
    self,
    *,
    project_id: Optional[ID_TYPE] = None,
    project_name: Optional[str] = None,
) -> pd.DataFrame
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="project_id"></span>`project_id` | `Optional[ID_TYPE]` | 否 | 实验对应的项目 ID。默认值：`None`。 |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 实验对应的项目名称。默认值：`None`。 |

## 返回值 {#returns}

`pd.DataFrame`

包含测试结果的 DataFrame。
