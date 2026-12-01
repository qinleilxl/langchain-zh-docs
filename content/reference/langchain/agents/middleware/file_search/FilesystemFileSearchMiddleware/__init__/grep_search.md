---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware/__init__/grep_search"
title: "grep_search"
qualifiedName: "langchain.agents.middleware.file_search.FilesystemFileSearchMiddleware.__init__.grep_search"
descriptionZh: "快速搜索文件内容，适用于不同规模的代码库。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py#L209"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

快速搜索文件内容，适用于不同规模的代码库。

使用正则表达式搜索文件内容。支持完整的正则语法，并可通过 `include` 参数按模式筛选文件。

## 签名 {#signature}

```python
def grep_search(
    pattern: str,
    path: str = '/',
    include: str | None = None,
    output_mode: Literal['files_with_matches', 'content', 'count'] = 'files_with_matches',
) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="pattern"></span>`pattern` | `str` | 是 | 用于搜索文件内容的正则表达式。 |
| <span id="path"></span>`path` | `str` | 否 | 要搜索的目录。未指定时，从中间件配置的根目录开始搜索。默认值：`'/'`。 |
| <span id="include"></span>`include` | `str \| None` | 否 | 筛选文件的模式，例如 `'*.js'` 或 `'*.{ts,tsx}'`。默认值：`None`。 |
| <span id="output_mode"></span>`output_mode` | `Literal['files_with_matches', 'content', 'count']` | 否 | 输出格式：`'files_with_matches'` 仅列出有匹配项的文件路径；`'content'` 按 `file:line:content` 格式列出匹配行；`'count'` 按文件统计匹配数。默认值：`'files_with_matches'`。 |

## 返回值 {#returns}

`str`

按 `output_mode` 指定的格式返回搜索结果。没有匹配项时返回 `'No matches found'`。

**说明：** 这是由构造函数创建的工具包装函数，并非可直接从中间件模块导入的顶层函数。工具调用限制在配置的文件搜索根目录内。
