---
source: "https://reference.langchain.com/python/langsmith/client/Client/delete_examples"
title: "delete_examples"
kind: "method"
descriptionZh: "按 ID 批量删除样例。"
qualifiedName: "langsmith.client.Client.delete_examples"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L7449"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

按 ID 批量删除样例。

## 签名 {#signature}

```python
delete_examples(
    self,
    example_ids: Sequence[ID_TYPE],
    *,
    hard_delete: bool = False,
) -> None
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="example_ids"></span>`example_ids` | `Sequence[ID_TYPE]` | 是 | 要删除的样例 ID 序列。 |
| <span id="hard_delete"></span>`hard_delete` | `bool` | 否 | `True` 表示永久删除；`False` 表示软删除。默认值：`False`。 |

## 返回值 {#returns}

`None`

无返回值。
