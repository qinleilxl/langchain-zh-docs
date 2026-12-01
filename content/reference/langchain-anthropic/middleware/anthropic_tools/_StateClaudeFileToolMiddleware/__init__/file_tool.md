---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/_StateClaudeFileToolMiddleware/__init__/file_tool"
title: "file_tool"
kind: "function"
descriptionZh: "在虚拟文件系统上执行文件操作。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools._StateClaudeFileToolMiddleware.__init__.file_tool"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L214"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

在虚拟文件系统上执行文件操作。


## 签名 {#signature}


~~~python
file_tool(
    runtime: ToolRuntime[None, AnthropicToolsState],
    command: str,
    path: str,
    file_text: str | None = None,
    old_str: str | None = None,
    new_str: str | None = None,
    insert_line: int | None = None,
    new_path: str | None = None,
    view_range: list[int] | None = None,
) -> Command | str
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="runtime"></span>`runtime` | `ToolRuntime[None, AnthropicToolsState]` | 是 | 提供状态访问权限的工具运行时。 |
| <span id="command"></span>`command` | `str` | 是 | 要执行的操作。 |
| <span id="path"></span>`path` | `str` | 是 | 要操作的文件路径。 |
| <span id="file_text"></span>`file_text` | `str \| None` | 否 | 创建文件时写入的完整内容。默认值：`None`。 |
| <span id="old_str"></span>`old_str` | `str \| None` | 否 | 执行 `str_replace` 时要替换的原字符串。默认值：`None`。 |
| <span id="new_str"></span>`new_str` | `str \| None` | 否 | 执行 `str_replace` 时使用的替换字符串。默认值：`None`。 |
| <span id="insert_line"></span>`insert_line` | `int \| None` | 否 | 执行插入操作时的行号。默认值：`None`。 |
| <span id="new_path"></span>`new_path` | `str \| None` | 否 | 重命名操作的目标路径。默认值：`None`。 |
| <span id="view_range"></span>`view_range` | `list[int] \| None` | 否 | 查看文件时使用的行号范围 `[start, end]`。默认值：`None`。 |

## 返回值 {#returns}


`Command | str`

返回用于更新状态的命令，或返回字符串结果。
