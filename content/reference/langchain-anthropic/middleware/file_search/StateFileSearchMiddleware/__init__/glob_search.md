---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/__init__/glob_search"
title: "glob_search"
kind: "function"
descriptionZh: "快速按路径模式查找文件的工具，适用于任意规模的代码库。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.file_search.StateFileSearchMiddleware.__init__.glob_search"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/file_search.py#L133"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

快速按路径模式查找文件的工具，适用于任意规模的代码库。

支持 `**/*.js` 或 `src/**/*.ts` 等 Glob 模式。

返回匹配的文件路径，按修改时间排序。

需要按文件名模式查找文件时，使用此工具。


## 签名 {#signature}


~~~python
glob_search(
    runtime: ToolRuntime[None, AnthropicToolsState],
    pattern: str,
    path: str = '/',
) -> str
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="pattern"></span>`pattern` | `str` | 是 | 用于匹配文件的 Glob 模式。 |
| <span id="path"></span>`path` | `str` | 否 | 要搜索的目录。未指定时从根目录开始。默认值：`'/'`。 |

## 返回值 {#returns}


`str`

返回以换行符分隔的匹配文件路径，按修改时间从新到旧排序。

没有匹配项时，返回 `'No files found'`。
