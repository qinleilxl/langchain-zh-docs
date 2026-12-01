---
kind: "method"
source: "https://reference.langchain.com/python/langsmith/client/Client/list_shared_examples"
title: "list_shared_examples"
qualifiedName: "langsmith.client.Client.list_shared_examples"
descriptionZh: "列出已共享数据集中的样例。"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L5017"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

列出已共享数据集中的样例。

## 签名 {#signature}

```python
list_shared_examples(
    self,
    share_token: str,
    *,
    example_ids: Optional[list[ID_TYPE]] = None,
    limit: Optional[int] = None,
) -> Iterator[ls_schemas.Example]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="share_token"></span>`share_token` | `str` | 是 | 数据集的共享令牌。当前版本需要有效的 UUID；如果只有共享链接，请先从链接中取出令牌。 |
| <span id="example_ids"></span>`example_ids` | `Optional[list[ID_TYPE]]` | 否 | 只返回 ID 在此列表中的样例。默认值：`None`。 |
| <span id="limit"></span>`limit` | `Optional[int]` | 否 | 最多返回的样例数。默认值：`None`。 |

## 返回值 {#returns}

`Iterator[ls_schemas.Example]`

逐个产生符合筛选条件的共享样例。
