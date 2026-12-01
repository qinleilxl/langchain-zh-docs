---
source: https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend
title: ContextHubBackend
kind: class
descriptionZh: 将文件持久存储在 LangSmith Hub 的智能体仓库中。
qualifiedName: deepagents.backends.context_hub.ContextHubBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/context_hub.py#L101
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将文件持久存储在 LangSmith Hub 的智能体仓库中。

## 签名 {#signature}

```python
ContextHubBackend(
    self,
    identifier: str,
    *,
    client: Client | None = None,
)
```

## 参数 {#parameters}

- <span id="identifier"></span>`identifier`：Hub 智能体仓库标识符，格式为 `"owner/name"` 或 `"-/name"`。
- <span id="client"></span>`client`：LangSmith 客户端。未提供或传入 `None` 时会创建 `Client()`。

## 继承 {#extends}

[`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)

## 构造函数 {#constructors}

```python
__init__(
    self,
    identifier: str,
    *,
    client: Client | None = None,
) -> None
```

## 方法 {#methods}

- <span id="member-get_linked_entries-0"></span>[`get_linked_entries()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/get_linked_entries)：返回链接条目的路径到仓库标识符的映射。
- <span id="member-has_prior_commits-1"></span>[`has_prior_commits()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/has_prior_commits)：仓库已存在且至少有一次提交时返回 `True`。
- <span id="member-read-2"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/read)：按起始行和最大行数读取文件，返回未经格式化的原始内容。
- <span id="member-write-3"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/write)：将文本内容提交到指定路径。
- <span id="member-edit-4"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/edit)：在文件中将旧字符串替换为新字符串。
- <span id="member-delete-5"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/delete)：提交删除操作。删除指定文件及其路径下的所有条目，因此支持递归删除目录。
- <span id="member-ls-6"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/ls)：列出指定路径的直接文件和子目录，不递归。
- <span id="member-grep-7"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/grep)：按字面量查找文件内容，可按路径、`glob` 和匹配数量限制筛选。这里的 `glob` 使用 `fnmatch` 的规则，和 `glob()` 不同。
- <span id="member-glob-8"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/glob)：列出指定路径下符合通用 glob 规则的文件。也兼容从仓库根目录写起的模式。
- <span id="member-upload_files-9"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/upload_files)：在一次提交中上传文本文件。不是 UTF-8 的输入按文件单独报错。
- <span id="member-download_files-10"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/context_hub/ContextHubBackend/download_files)：下载文件的原始字节。找不到的路径按文件返回 `file_not_found`。

## 继承的方法 {#inherited-methods}

- <span id="inherited-BackendProtocol-als-0"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)：异步列出目录。
- <span id="inherited-BackendProtocol-aread-1"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aread)：异步读取文件。
- <span id="inherited-BackendProtocol-agrep-2"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)：异步搜索文本。
- <span id="inherited-BackendProtocol-aglob-3"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)：异步查找匹配模式的文件。
- <span id="inherited-BackendProtocol-awrite-4"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/awrite)：异步写入文件。
- <span id="inherited-BackendProtocol-aedit-5"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aedit)：异步编辑文件。
- <span id="inherited-BackendProtocol-adelete-6"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adelete)：异步删除文件或目录。
- <span id="inherited-BackendProtocol-aupload_files-7"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)：异步上传文件。
- <span id="inherited-BackendProtocol-adownload_files-8"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)：异步下载文件。
