---
source: "https://reference.langchain.com/python/langsmith/client/Client/read_example"
title: "read_example"
kind: "method"
descriptionZh: "通过 LangSmith API 读取一条样例。"
qualifiedName: "langsmith.client.Client.read_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7009"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 读取一条样例。

## 签名 {#signature}

```python
read_example(
    self,
    example_id: ID_TYPE,
    *,
    as_of: Optional[datetime.datetime] = None,
) -> ls_schemas.Example
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="example_id"></span>`example_id` | `ID_TYPE` | 是 | 要读取的样例 ID。 |
| <span id="as_of"></span>`as_of` | `Optional[datetime.datetime]` | 否 | 要读取的数据集版本的时间戳。只读取该版本中已有的样例。此方法仅接受 `datetime.datetime`。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Example`

读取到的样例。
