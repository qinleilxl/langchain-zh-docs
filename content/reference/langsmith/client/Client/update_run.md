---
source: "https://reference.langchain.com/python/langsmith/client/Client/update_run"
title: "update_run"
kind: "method"
descriptionZh: "通过 LangSmith API 更新运行记录。"
qualifiedName: "langsmith.client.Client.update_run"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L3648"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

通过 LangSmith API 更新运行记录。

## 签名 {#signature}

```python
update_run(
    self,
    run_id: ID_TYPE,
    *,
    name: Optional[str] = None,
    run_type: Optional[RUN_TYPE_T] = None,
    start_time: Optional[datetime.datetime] = None,
    end_time: Optional[datetime.datetime] = None,
    error: Optional[str] = None,
    inputs: Optional[dict] = None,
    outputs: Optional[dict] = None,
    events: Optional[Sequence[dict]] = None,
    extra: Optional[dict] = None,
    tags: Optional[list[str]] = None,
    attachments: Optional[ls_schemas.Attachments] = None,
    dangerously_allow_filesystem: bool = False,
    reference_example_id: str | uuid.UUID | None = None,
    api_key: Optional[str] = None,
    api_url: Optional[str] = None,
    service_key: Optional[str] = None,
    tenant_id: Optional[str] = None,
    authorization: Optional[str] = None,
    cookie: Optional[str] = None,
    **kwargs: Any,
) -> None
```

## 说明 {#description}

采样以运行所属链路为准。更新子运行时，请传入 `trace_id` 或 `dotted_order`；否则会对该运行自身的 ID 取哈希，采样结果可能不一致。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="run_id"></span>`run_id` | `Union[UUID, str]` | 是 | 要更新的运行 ID。 |
| <span id="name"></span>`name` | `Optional[str]` | 否 | 运行名称。 默认值：`None`。 |
| <span id="run_type"></span>`run_type` | `Optional[str]` | 否 | 运行类型，例如 `llm`、`chain` 或 `tool`。 默认值：`None`。 |
| <span id="start_time"></span>`start_time` | `Optional[datetime.datetime]` | 否 | 运行的开始时间。 默认值：`None`。 |
| <span id="end_time"></span>`end_time` | `Optional[datetime.datetime]` | 否 | 运行的结束时间。 默认值：`None`。 |
| <span id="error"></span>`error` | `Optional[str]` | 否 | 运行的错误消息。 默认值：`None`。 |
| <span id="inputs"></span>`inputs` | `Optional[Dict]` | 否 | 运行的输入。 默认值：`None`。 |
| <span id="outputs"></span>`outputs` | `Optional[Dict]` | 否 | 运行的输出。 默认值：`None`。 |
| <span id="events"></span>`events` | `Optional[Sequence[dict]]` | 否 | 运行的事件。 默认值：`None`。 |
| <span id="extra"></span>`extra` | `Optional[Dict]` | 否 | 运行的附加信息。 默认值：`None`。 |
| <span id="tags"></span>`tags` | `Optional[List[str]]` | 否 | 运行的标签。 默认值：`None`。 |
| <span id="attachments"></span>`attachments` | `Optional[Dict[str, Attachment]]` | 否 | 要添加到运行的附件字典。键是附件名称，值为包含数据及 MIME 类型的 `Attachment` 对象。 默认值：`None`。 |
| <span id="reference_example_id"></span>`reference_example_id` | `Optional[Union[str, uuid.UUID]]` | 否 | 运行输入来自哪个样例，以该样例的 ID 表示。用于实验中的运行。 默认值：`None`。 |
| <span id="api_key"></span>`api_key` | `Optional[str]` | 否 | 仅在这次运行中使用的 API 密钥。 默认值：`None`。 |
| <span id="api_url"></span>`api_url` | `Optional[str]` | 否 | 仅在这次运行中使用的 API URL。 默认值：`None`。 |
| <span id="service_key"></span>`service_key` | `Optional[str]` | 否 | 用于服务间身份验证的 JWT 密钥。 默认值：`None`。 |
| <span id="tenant_id"></span>`tenant_id` | `Optional[str]` | 否 | 多租户请求所用的租户 ID。 默认值：`None`。 |
| <span id="authorization"></span>`authorization` | `Optional[str]` | 否 | `Authorization` 标头的值。 默认值：`None`。 |
| <span id="cookie"></span>`cookie` | `Optional[str]` | 否 | `Cookie` 标头的值。 默认值：`None`。 |
| <span id="**kwargs"></span><span id="kwargs"></span>`**kwargs` | `Any` | 否 | 除 `address` 外，其他附加关键字参数均会忽略。 |
| <span id="dangerously_allow_filesystem"></span>`dangerously_allow_filesystem` | `bool` | 否 | 是否允许把本地文件作为附件。默认值：`False`。 |

## 返回值 {#returns}

`None`。
