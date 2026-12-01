---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/configure"
title: "configure"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManager.configure"
descriptionZh: "配置异步回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

配置异步回调管理器。

## 签名 {#signature}

```python
@classmethod
def configure(
    cls,
    inheritable_callbacks: Callbacks = None,
    local_callbacks: Callbacks = None,
    verbose: bool = False,
    inheritable_tags: list[str] | None = None,
    local_tags: list[str] | None = None,
    inheritable_metadata: dict[str, Any] | None = None,
    local_metadata: dict[str, Any] | None = None,
    *,
    langsmith_inheritable_metadata: Mapping[str, Any] | None = None,
    langsmith_inheritable_tags: list[str] | None = None,
) -> AsyncCallbackManager:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="inheritable_callbacks"></span>`inheritable_callbacks` | `Callbacks` | 否 | 可继承的回调。默认值：`None`。 |
| <span id="local_callbacks"></span>`local_callbacks` | `Callbacks` | 否 | 本地回调。默认值：`None`。 |
| <span id="verbose"></span>`verbose` | `bool` | 否 | 是否启用详细输出模式。默认值：`False`。 |
| <span id="inheritable_tags"></span>`inheritable_tags` | `list[str] \| None` | 否 | 可继承的标签。默认值：`None`。 |
| <span id="local_tags"></span>`local_tags` | `list[str] \| None` | 否 | 本地标签。默认值：`None`。 |
| <span id="inheritable_metadata"></span>`inheritable_metadata` | `dict[str, Any] \| None` | 否 | 可继承的元数据。默认值：`None`。 |
| <span id="local_metadata"></span>`local_metadata` | `dict[str, Any] \| None` | 否 | 本地元数据。默认值：`None`。 |
| <span id="langsmith_inheritable_metadata"></span>`langsmith_inheritable_metadata` | `Mapping[str, Any] \| None` | 否 | 通过 `set_defaults` 应用于各个 `LangChainTracer` 处理器的可继承默认元数据。默认值：`None`。 |
| <span id="langsmith_inheritable_tags"></span>`langsmith_inheritable_tags` | `list[str] \| None` | 否 | 通过 `set_defaults` 应用于各个 `LangChainTracer` 处理器的可继承默认标签。默认值：`None`。 |

## 返回值 {#returns}

`AsyncCallbackManager`

配置完成的异步回调管理器。

## 相关指南 {#related-docs}

- [Agent Server 的 A2A 端点](https://docs.langchain.com/langsmith/server-a2a)
- [跟踪 PydanticAI 智能体](https://docs.langchain.com/langsmith/trace-with-pydantic-ai)
- [跟踪 Semantic Kernel 智能体](https://docs.langchain.com/langsmith/trace-with-semantic-kernel)
- [使用 OpenTelemetry 跟踪](https://docs.langchain.com/langsmith/trace-with-opentelemetry)
