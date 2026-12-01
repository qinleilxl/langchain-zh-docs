---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware"
title: "ClaudeBashToolMiddleware"
kind: "class"
descriptionZh: "向模型提供 Anthropic 原生 Bash 工具的中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.bash.ClaudeBashToolMiddleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/bash.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

向模型提供 Anthropic 原生 Bash 工具的中间件。


## 签名 {#signature}


~~~python
ClaudeBashToolMiddleware(
    self,
    workspace_root: str | None = None,
    *,
    startup_commands: tuple[str, ...] | list[str] | str | None = None,
    shutdown_commands: tuple[str, ...] | list[str] | str | None = None,
    execution_policy: Any | None = None,
    redaction_rules: tuple[Any, ...] | list[Any] | None = None,
    tool_description: str | None = None,
    env: dict[str, Any] | None = None,
)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="workspace_root"></span>`workspace_root` | `str \| None` | 否 | Shell 会话的基础目录。未指定时创建临时目录。默认值：`None`。 |
| <span id="startup_commands"></span>`startup_commands` | `tuple[str, ...] \| list[str] \| str \| None` | 否 | 可选的命令列表，在会话启动后执行。默认值：`None`。 |
| <span id="shutdown_commands"></span>`shutdown_commands` | `tuple[str, ...] \| list[str] \| str \| None` | 否 | 可选的命令列表，在会话关闭前执行。默认值：`None`。 |
| <span id="execution_policy"></span>`execution_policy` | `Any \| None` | 否 | 控制超时和其他限制的执行策略。默认值：`None`。 |
| <span id="redaction_rules"></span>`redaction_rules` | `tuple[Any, ...] \| list[Any] \| None` | 否 | 可选的输出脱敏规则。默认值：`None`。 |
| <span id="tool_description"></span>`tool_description` | `str \| None` | 否 | 可选的工具说明，用于覆盖默认说明。默认值：`None`。 |
| <span id="env"></span>`env` | `dict[str, Any] \| None` | 否 | Shell 会话可选的环境变量。默认值：`None`。 |

## 继承 {#extends}

- `ShellToolMiddleware`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    workspace_root: str | None = None,
    *,
    startup_commands: tuple[str, ...] | list[str] | str | None = None,
    shutdown_commands: tuple[str, ...] | list[str] | str | None = None,
    execution_policy: Any | None = None,
    redaction_rules: tuple[Any, ...] | list[Any] | None = None,
    tool_description: str | None = None,
    env: dict[str, Any] | None = None,
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `workspace_root` | `str \| None` |
| `startup_commands` | `tuple[str, ...] \| list[str] \| str \| None` |
| `shutdown_commands` | `tuple[str, ...] \| list[str] \| str \| None` |
| `execution_policy` | `Any \| None` |
| `redaction_rules` | `tuple[Any, ...] \| list[Any] \| None` |
| `tool_description` | `str \| None` |
| `env` | `dict[str, Any] \| None` |

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware/wrap_model_call)
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware/awrap_model_call)

## 相关指南 {#related-docs}

- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
