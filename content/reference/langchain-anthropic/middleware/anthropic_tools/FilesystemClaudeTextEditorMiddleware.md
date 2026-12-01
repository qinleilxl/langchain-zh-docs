---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware"
title: "FilesystemClaudeTextEditorMiddleware"
kind: "class"
descriptionZh: "基于文件系统的文本编辑器工具中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.FilesystemClaudeTextEditorMiddleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L1090"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

基于文件系统的文本编辑器工具中间件。

提供 Anthropic 的 `text_editor` 工具，并使用本地文件系统存储文件。持久化由用户通过存储卷、Git 或其他机制管理。


## 签名 {#signature}


~~~python
FilesystemClaudeTextEditorMiddleware(
    self,
    *,
    root_path: str,
    allowed_prefixes: list[str] | None = None,
    max_file_size_mb: int = 10,
)
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain.agents import create_agent
from langchain.agents.middleware import FilesystemTextEditorToolMiddleware

agent = create_agent(
    model=model,
    tools=[],
    middleware=[FilesystemTextEditorToolMiddleware(root_path="/workspace")],
)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="root_path"></span>`root_path` | `str` | 是 | 文件操作的根目录。 |
| <span id="allowed_prefixes"></span>`allowed_prefixes` | `list[str] \| None` | 否 | 允许的虚拟路径前缀列表，可省略。传入 `None` 时，使用 `['/']`。 |
| <span id="max_file_size_mb"></span>`max_file_size_mb` | `int` | 否 | 文件大小上限，单位为 MB。默认值：`10`。 |

## 继承 {#extends}

- `_FilesystemClaudeFileToolMiddleware`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    *,
    root_path: str,
    allowed_prefixes: list[str] | None = None,
    max_file_size_mb: int = 10,
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `root_path` | `str` |
| `allowed_prefixes` | `list[str] \| None` |
| `max_file_size_mb` | `int` |

## 相关指南 {#related-docs}

- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
