---
source: "https://reference.langchain.com/python/langsmith/client/Client/get_run_url"
title: "get_run_url"
kind: "method"
descriptionZh: "获取某次运行的 URL。"
qualifiedName: "langsmith.client.Client.get_run_url"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L4637"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

获取某次运行的 URL。

## 签名 {#signature}

```python
get_run_url(
    self,
    *,
    run: ls_schemas.RunBase,
    project_name: Optional[str] = None,
    project_id: Optional[ID_TYPE] = None,
    address: Optional[Address] = None,
) -> str
```

## 说明 {#description}

不建议在智能体运行期间调用此方法。它更适合在运行结束后做数据分析或 ETL（提取、转换和加载）。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="run"></span>`run` | `RunBase` | 是 | 运行对象。 |
| <span id="project_name"></span>`project_name` | `Optional[str]` | 否 | 项目名称。 默认值：`None`。 |
| <span id="project_id"></span>`project_id` | `Optional[Union[UUID, str]]` | 否 | 项目 ID。 默认值：`None`。 |
| <span id="address"></span>`address` | `Optional[Address]` | 否 | 指向所属项目的地址，适用于未填写项目名称的运行，例如发送运行时的 `AgentAddress` 或 `ExperimentAddress`。客户端会执行一次请求来解析地址，服务端需为 LangSmith 0.18 或更高版本。地址必须指向该运行所在的项目；如果运行已包含自己的 `address`，则无需另传。 默认值：`None`。 |

## 返回值 {#returns}

`str`，即该运行的 URL。

## 弃用说明 {#deprecated}

> [!WARNING]
> `get_run_url()` 已弃用，并将在 2027 年 1 月 31 日之后移除。请改用 `client.runs.get_url()`，具体参见[迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-runs#runs-get-url)。
