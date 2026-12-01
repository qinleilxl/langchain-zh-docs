---
source: "https://reference.langchain.com/python/langsmith/client/Client/create_chat_example"
title: "create_chat_example"
kind: "method"
descriptionZh: "向聊天类型的数据集添加一条样例。"
qualifiedName: "langsmith.client.Client.create_chat_example"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L6111"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

向聊天类型的数据集添加一条样例。

## 签名 {#signature}

```python
create_chat_example(
    self,
    messages: list[Union[Mapping[str, Any], ls_schemas.BaseMessageLike]],
    generations: Optional[Union[Mapping[str, Any], ls_schemas.BaseMessageLike]] = None,
    dataset_id: Optional[ID_TYPE] = None,
    dataset_name: Optional[str] = None,
    created_at: Optional[datetime.datetime] = None,
) -> ls_schemas.Example
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `list[Union[Mapping[str, Any], ls_schemas.BaseMessageLike]]` | 是 | 样例的输入消息列表。 |
| <span id="generations"></span>`generations` | `Optional[Union[Mapping[str, Any], ls_schemas.BaseMessageLike]]` | 否 | 样例的输出消息。默认值：`None`。 |
| <span id="dataset_id"></span>`dataset_id` | `Optional[ID_TYPE]` | 否 | 数据集的 ID。默认值：`None`。 |
| <span id="dataset_name"></span>`dataset_name` | `Optional[str]` | 否 | 数据集的名称。默认值：`None`。 |
| <span id="created_at"></span>`created_at` | `Optional[datetime.datetime]` | 否 | 样例的创建时间戳。默认值：`None`。 |

## 返回值 {#returns}

`ls_schemas.Example`

新建的样例。
