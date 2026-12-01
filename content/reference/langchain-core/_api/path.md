---
title: "path"
kind: "module"
descriptionZh: "将文件路径转换为包内相对路径或 Python 导入路径的内部工具。"
qualifiedName: "langchain_core._api.path"
source: "https://reference.langchain.com/python/langchain-core/_api/path"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/path.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将文件路径转换为包内相对路径或 Python 导入路径的内部工具。

默认以 LangChain Core 包目录为基准。

## 属性 {#properties}

- <span id="member-HERE-0"></span>[`HERE`](https://reference.langchain.com/python/langchain-core/_api/path/HERE)：当前模块所在的 `_api` 目录。
- <span id="member-PACKAGE_DIR-1"></span>[`PACKAGE_DIR`](https://reference.langchain.com/python/langchain-core/_api/path/PACKAGE_DIR)：LangChain Core 包的目录。
- <span id="member-SEPARATOR-2"></span>[`SEPARATOR`](https://reference.langchain.com/python/langchain-core/_api/path/SEPARATOR)：当前操作系统的路径分隔符。

## 函数 {#functions}

- <span id="member-get_relative_path-0"></span>[`get_relative_path`](https://reference.langchain.com/python/langchain-core/_api/path/get_relative_path)：获取文件相对于基准目录的路径。
- <span id="member-as_import_path-1"></span>[`as_import_path`](https://reference.langchain.com/python/langchain-core/_api/path/as_import_path)：将文件路径转换为不含 LangChain 顶层包名的导入路径。
