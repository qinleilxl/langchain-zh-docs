---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult"
title: "CommandExecutionResult"
qualifiedName: "langchain.agents.middleware.shell_tool.CommandExecutionResult"
descriptionZh: "命令执行的结构化结果。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

命令执行的结构化结果。

## 签名 {#signature}

```python
CommandExecutionResult(
    output: str,
    exit_code: int | None,
    timed_out: bool,
    truncated_by_lines: bool,
    truncated_by_bytes: bool,
    total_lines: int,
    total_bytes: int,
)
```

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    output: str,
    exit_code: int | None,
    timed_out: bool,
    truncated_by_lines: bool,
    truncated_by_bytes: bool,
    total_lines: int,
    total_bytes: int,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `output` | `str` |
| `exit_code` | `int \| None` |
| `timed_out` | `bool` |
| `truncated_by_lines` | `bool` |
| `truncated_by_bytes` | `bool` |
| `total_lines` | `int` |
| `total_bytes` | `int` |

**说明：** 行数和字节数是输出收集器的统计值。输出可能被截断，因此不要将此结果视为完整审计日志。

## 属性 {#properties}

- <span id="member-output-0"></span>[`output`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/output)：收集到的标准输出和标准错误文本，可能因执行策略的行数或字节限制而截断。
- <span id="member-exit_code-1"></span>[`exit_code`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/exit_code)：命令的退出码；无法获取退出码时为 `None`。
- <span id="member-timed_out-2"></span>[`timed_out`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/timed_out)：命令是否超过本次执行的等待时限。
- <span id="member-truncated_by_lines-3"></span>[`truncated_by_lines`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/truncated_by_lines)：输出是否因行数超过执行策略上限而被截断。
- <span id="member-truncated_by_bytes-4"></span>[`truncated_by_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/truncated_by_bytes)：输出是否因字节数超过执行策略上限而被截断。
- <span id="member-total_lines-5"></span>[`total_lines`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/total_lines)：输出收集器统计的行数，包含超过截断阈值而未保留的行。
- <span id="member-total_bytes-6"></span>[`total_bytes`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult/total_bytes)：输出收集器统计的字节数，按 UTF-8 编码计算，包含超过截断阈值而未保留的部分。
