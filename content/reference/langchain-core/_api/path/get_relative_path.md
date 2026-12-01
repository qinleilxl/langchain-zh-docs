---
title: "get_relative_path"
kind: "function"
descriptionZh: "获取文件相对于基准目录的路径。"
qualifiedName: "langchain_core._api.path.get_relative_path"
source: "https://reference.langchain.com/python/langchain-core/_api/path/get_relative_path"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/path.py#L11"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取文件相对于基准目录的路径。

使用 `pathlib.Path.relative_to()` 计算，不会访问文件内容。

## 签名 {#signature}

~~~python
def get_relative_path(file: Path | str, *, relative_to: Path = PACKAGE_DIR) -> str
~~~

## 参数 {#parameters}

- <span id="file"></span>`file: Path | str`：要转换的文件路径。可以传入 `pathlib.Path` 对象或字符串。
- <span id="relative_to"></span>`relative_to: Path`（默认 `PACKAGE_DIR`）：计算相对路径时使用的基准目录，默认是 LangChain Core 包的目录。

## 返回值 {#returns}

`str`：相对路径字符串。

## 异常 {#raises}

`ValueError`：文件路径不在指定的基准路径内，或路径类型不兼容。
