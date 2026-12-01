---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend
title: CompositeBackend
kind: class
descriptionZh: 按路径前缀将文件操作路由到不同的后端。
status: translated
qualifiedName: deepagents.backends.composite.CompositeBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L228
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

按路径前缀将文件操作路由到不同的后端。

按前缀长度从长到短匹配路径，并将操作交给对应后端。未匹配的路径走默认后端。

## 签名 {#signature}

```python
CompositeBackend(
    self,
    default: BackendProtocol | StateBackend,
    routes: dict[str, BackendProtocol],
    *,
    artifacts_root: str = '/',
)
```

## 参数 {#parameters}

### `default` {#default}

类型：`BackendProtocol | StateBackend`。必填。

未匹配任何路由时使用的后端。

### `routes` {#routes}

类型：`dict[str, BackendProtocol]`。必填。

路径前缀到后端的映射。前缀必须以 `"/"` 开头，建议也以 `"/"` 结尾，例如 `"/memories/"`。

### `artifacts_root` {#artifacts_root}

类型：`str`。可选。默认值：`'/'`。

产物的根路径，例如中间件移出上下文的消息会写在此处。默认是 `"/"`。

## 继承 {#extends}

- `BackendProtocol`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    default: BackendProtocol | StateBackend,
    routes: dict[str, BackendProtocol],
    *,
    artifacts_root: str = '/',
) -> None
```

| 名称 | 类型 |
|------|------|
| `default` | `BackendProtocol \| StateBackend` |
| `routes` | `dict[str, BackendProtocol]` |
| `artifacts_root` | `str` |

## 属性 {#properties}

- <span id="member-default-0"></span>[`default: default`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/default)
- <span id="member-routes-1"></span>[`routes: routes`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/routes)
- <span id="member-sorted_routes-2"></span>[`sorted_routes`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/sorted_routes)
- <span id="member-artifacts_root-3"></span>[`artifacts_root: artifacts_root`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/artifacts_root)

## 方法 {#methods}

- <span id="member-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/ls)：列出目录内容，不递归。路径命中路由时只列出对应后端；路径为 `"/"` 时，合并默认后端和虚拟路由目录；其他路径仅列出默认后端。
- <span id="member-als-1"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/als)：`ls()` 的异步版本。
- <span id="member-read-2"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/read)：将操作路由到对应后端，读取文件内容。
- <span id="member-aread-3"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aread)：`read()` 的异步版本。
- <span id="member-grep-4"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/grep)：按字面量搜索文件。路径命中路由时只搜索相应后端；路径为 `"/"` 或 `None` 时搜索全部后端，否则只搜索默认后端。
- <span id="member-agrep-5"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/agrep)：`grep()` 的异步版本；路由行为及参数见该方法。
- <span id="member-glob-6"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/glob)：按路径前缀路由 glob 搜索。命中路由时搜索该路由；路径为 `"/"` 或 `None` 时搜索所有后端；其他路径只搜索默认后端。合并路由时，指向某一路由的模式会被重写为相对于该路由根目录的模式（见 `_strip_route_from_pattern`）；不带路径的模式原样转发，并在各个路由中递归匹配；锚定在根目录但不指向任何路由的模式会跳过路由后端，因为这些后端结果的深度总是超出该锚点允许的范围（见 `_route_glob_pattern`）。
- <span id="member-aglob-7"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aglob)：`glob()` 的异步版本；路由行为及参数见该方法。
- <span id="member-write-8"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/write)：将操作路由到对应后端，创建文件。
- <span id="member-awrite-9"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/awrite)：`write()` 的异步版本。
- <span id="member-edit-10"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/edit)：将操作路由到对应后端，编辑文件。
- <span id="member-aedit-11"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aedit)：`edit()` 的异步版本。
- <span id="member-delete-12"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/delete)：将删除操作路由到相应后端。此类重写了该方法，因此始终声明支持删除，`delete` 工具不会被过滤。若路由指向未实现删除的后端，会将其 `NotImplementedError` 转换为 `DeleteResult` 错误，而不直接向调用方抛出。
- <span id="member-adelete-13"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/adelete)：`delete()` 的异步版本。
- <span id="member-execute-14"></span>[`execute()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/execute)：通过默认后端执行 Shell 命令。与文件操作不同，命令执行不按路径路由，始终委托给默认后端。
- <span id="member-aexecute-15"></span>[`aexecute()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aexecute)：`execute()` 的异步版本；行为及参数见该方法。
- <span id="member-upload_files-16"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/upload_files)：批量上传多个文件。先按目标后端分组，每组只调用一次该后端的 `upload_files`，再按原始顺序合并结果。
- <span id="member-aupload_files-17"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aupload_files)：`upload_files()` 的异步版本。
- <span id="member-download_files-18"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/download_files)：批量下载多个文件。先按目标后端分组，每组只调用一次该后端的 `download_files`，再按原始顺序合并结果。
- <span id="member-adownload_files-19"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/adownload_files)：`download_files()` 的异步版本。

## 相关指南 {#related-docs}

- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [记忆](https://docs.langchain.com/oss/python/deepagents/memory)
- [内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
