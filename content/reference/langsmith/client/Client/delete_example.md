---
source: "https://reference.langchain.com/python/langsmith/client/Client/delete_example"
title: "delete_example"
kind: "method"
descriptionZh: "按 ID 删除一条样例。"
qualifiedName: "langsmith.client.Client.delete_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7432"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

按 ID 删除一条样例。

## 签名 {#signature}

```python
delete_example(
    self,
    example_id: ID_TYPE,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="example_id"></span>`example_id` | `ID_TYPE` | 是 | 要删除的样例 ID。 |

## 返回值 {#returns}

`None`

无返回值。
