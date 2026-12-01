---
source: "https://reference.langchain.com/python/langsmith/client/Client/create_run"
title: "create_run"
kind: "method"
descriptionZh: "将运行记录写入 LangSmith API。"
qualifiedName: "langsmith.client.Client.create_run"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L2492"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

将运行记录写入 LangSmith API。

## 签名 {#signature}

```python
create_run(
    self,
    name: str,
    inputs: dict[str, Any],
    run_type: RUN_TYPE_T,
    *,
    project_name: Optional[str] = None,
    revision_id: Optional[str] = None,
    dangerously_allow_filesystem: bool = False,
    api_key: Optional[str] = None,
    api_url: Optional[str] = None,
    **kwargs: Any,
) -> None
```

## 示例 {#examples}

```python
from langsmith import Client
import datetime
from uuid import uuid4

client = Client()

run_id = uuid4()
client.create_run(
    id=run_id,
    project_name=project_name,
    name="test_run",
    run_type="llm",
    inputs={"prompt": "hello world"},
    outputs={"generation": "hi there"},
    start_time=datetime.datetime.now(datetime.timezone.utc),
    end_time=datetime.datetime.now(datetime.timezone.utc),
    hide_inputs=True,
    hide_outputs=True,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="name"></span>`name` | `str` | 是 | 运行名称。 |
| <span id="inputs"></span>`inputs` | `Dict[str, Any]` | 是 | 运行的输入值。 |
| <span id="run_type"></span>`run_type` | `str` | 是 | 运行类型，例如 `tool`、`chain`、`llm`、`retriever`、`embedding`、`prompt` 或 `parser`。 |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 运行所属项目的名称。 默认值：`None`。 |
| <span id="revision_id"></span>`revision_id` | `Optional[Union[UUID, str]]` | 否 | 运行对应的修订 ID。 默认值：`None`。 |
| <span id="address"></span>`address` | `Optional[AgentAddress]` | 否 | 将运行发送到指定智能体而非项目，例如使用 `ls.agent_address(id, environment)` 创建的 `AgentAddress`。同一次调用中不得与 `project_name` 或 `session_id` 同时使用。默认从 `LANGSMITH_AGENT_*` 环境变量读取。通过 `**kwargs` 传入。 |
| <span id="api_key"></span>`api_key` | `Optional[str]` | 否 | 仅在这次运行中使用的 API 密钥。 默认值：`None`。 |
| <span id="api_url"></span>`api_url` | `Optional[str]` | 否 | 仅在这次运行中使用的 API URL。 默认值：`None`。 |
| <span id="service_key"></span>`service_key` | `Optional[str]` | 否 | 用于服务间身份验证的 JWT 密钥。通过 `**kwargs` 传入。 |
| <span id="tenant_id"></span>`tenant_id` | `Optional[str]` | 否 | 多租户请求所用的租户 ID。通过 `**kwargs` 传入。 |
| <span id="authorization"></span>`authorization` | `Optional[str]` | 否 | `Authorization` 标头的值。通过 `**kwargs` 传入。 |
| <span id="cookie"></span>`cookie` | `Optional[str]` | 否 | `Cookie` 标头的值。通过 `**kwargs` 传入。 |
| <span id="**kwargs"></span><span id="kwargs"></span>`**kwargs` | `Any` | 否 | 附加关键字参数。 |
| <span id="dangerously_allow_filesystem"></span>`dangerously_allow_filesystem` | `bool` | 否 | 是否允许把本地文件作为附件。默认值：`False`。 |

## 返回值 {#returns}

`None`。

## 异常 {#raises}

使用托管服务但未提供 API 密钥时，会抛出 `LangSmithUserError`。
