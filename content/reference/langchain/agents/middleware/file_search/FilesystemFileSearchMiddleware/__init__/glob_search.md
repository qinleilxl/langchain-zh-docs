---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware/__init__/glob_search"
title: "glob_search"
qualifiedName: "langchain.agents.middleware.file_search.FilesystemFileSearchMiddleware.__init__.glob_search"
descriptionZh: "按模式快速匹配文件路径，适用于不同规模的代码库。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按模式快速匹配文件路径，适用于不同规模的代码库。

支持 `**/*.js`、`src/**/*.ts` 等 glob 模式。

返回按修改时间排序的匹配文件路径。

需要按文件名模式查找文件时使用此工具。

## 签名 {#signature}

```python
def glob_search(
    pattern: str,
    path: str = '/',
) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="pattern"></span>`pattern` | `str` | 是 | 用于匹配文件路径的 glob 模式。 |
| <span id="path"></span>`path` | `str` | 否 | 要搜索的目录。未指定时，从中间件配置的根目录开始搜索。默认值：`'/'`。 |

## 返回值 {#returns}

`str`

用换行符分隔的匹配文件路径列表，按修改时间排序。

**说明：** 这是由构造函数创建的工具包装函数，并非可直接从中间件模块导入的顶层函数。匹配时只返回配置根目录内的文件，并按最近修改时间从新到旧排列；没有匹配时返回 `'No files found'`。
