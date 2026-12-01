---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/__init__/grep_search"
title: "grep_search"
kind: "function"
descriptionZh: "快速搜索文件内容的工具，适用于任意规模的代码库。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.file_search.StateFileSearchMiddleware.__init__.grep_search"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/file_search.py#L161"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

快速搜索文件内容的工具，适用于任意规模的代码库。

使用正则表达式搜索文件内容。

支持完整的正则表达式语法，并可用 `include` 参数按文件模式筛选。


## 签名 {#signature}


~~~python
grep_search(
    runtime: ToolRuntime[None, AnthropicToolsState],
    pattern: str,
    path: str = '/',
    include: str | None = None,
    output_mode: Literal['files_with_matches', 'content', 'count'] = 'files_with_matches',
) -> str
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="pattern"></span>`pattern` | `str` | 是 | 用于搜索文件内容的正则表达式。 |
| <span id="path"></span>`path` | `str` | 否 | 要搜索的目录。未指定时从根目录开始。默认值：`'/'`。 |
| <span id="include"></span>`include` | `str \| None` | 否 | 筛选文件的模式，例如 `'*.js'` 或 `'*.{ts,tsx}'`。默认值：`None`。 |
| <span id="output_mode"></span>`output_mode` | `Literal['files_with_matches', 'content', 'count']` | 否 | 输出格式。`'files_with_matches'` 只返回存在匹配项的文件路径；`'content'` 按 `文件:行号:内容` 的格式返回匹配行；`'count'` 返回各文件的匹配次数。默认值：`'files_with_matches'`。 |

## 返回值 {#returns}


`str`

按 `output_mode` 指定的格式返回搜索结果。

没有匹配项时，返回 `'No matches found'`。
