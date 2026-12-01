---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/env/get_runtime_environment"
title: "get_runtime_environment"
qualifiedName: "langchain_core.env.get_runtime_environment"
descriptionZh: "获取 LangChain 的运行环境信息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/env.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取 LangChain 的运行环境信息。

## 签名 {#signature}

~~~python
get_runtime_environment() -> dict[str, str]
~~~

## 返回值 {#returns}

`dict[str, str]`：包含运行环境信息的字典。各键分别表示：

- `library_version`：当前的 LangChain Core 版本。
- `library`：所用库的名称，值为 `"langchain-core"`。
- `platform`：操作系统和平台信息。
- `runtime`：运行时名称，值为 `"python"`。
- `runtime_version`：Python 的版本。

结果会在同一进程中缓存。
