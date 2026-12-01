---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend
title: StoreBackend
kind: class
descriptionZh: 使用 LangGraph 的 BaseStore 跨对话线程存储文件。
status: translated
qualifiedName: deepagents.backends.store.StoreBackend
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L90
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

将文件持久化到 LangGraph 的 `BaseStore` 中。

该后端使用 LangGraph 的 Store 实现跨对话存储。文件按命名空间组织，可跨所有线程保留。

文件的作用域由调用方传入的 `namespace` 工厂函数决定，例如按用户或按助手隔离。

## 签名 {#signature}

```python
StoreBackend(
    self,
    *,
    namespace: NamespaceFactory,
    store: BaseStore | None = None,
)
```

## 参数 {#parameters}

### `namespace` {#namespace}

类型：`NamespaceFactory`。必填。

接收 `Runtime` 并返回命名空间元组的可调用对象，用于限定存储操作的作用域。不允许使用通配符 `*`。

### `store` {#store}

类型：`BaseStore | None`。可选。默认值：`None`。

可选的 `BaseStore` 实例。传入后直接使用该实例；为 `None` 时，在调用时使用 `get_store()` 获取存储，因此需要处于 LangGraph 图的执行上下文中。

## 继承 {#extends}

- `BackendProtocol`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    namespace: NamespaceFactory,
    store: BaseStore | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `namespace` | `NamespaceFactory` |
| `store` | `BaseStore \| None` |

## 方法 {#methods}

- <span id="member-ls-0"></span>[`ls()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/ls)
- <span id="member-read-1"></span>[`read()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/read)
- <span id="member-aread-2"></span>[`aread()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/aread)
- <span id="member-write-3"></span>[`write()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/write)
- <span id="member-awrite-4"></span>[`awrite()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/awrite)
- <span id="member-edit-5"></span>[`edit()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/edit)
- <span id="member-aedit-6"></span>[`aedit()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/aedit)
- <span id="member-delete-7"></span>[`delete()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/delete)
- <span id="member-adelete-8"></span>[`adelete()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/adelete)
- <span id="member-grep-9"></span>[`grep()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/grep)
- <span id="member-glob-10"></span>[`glob()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/glob)
- <span id="member-upload_files-11"></span>[`upload_files()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/upload_files)
- <span id="member-download_files-12"></span>[`download_files()`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/download_files)

## 继承的成员

### `BackendProtocol`

- <span id="inherited-BackendProtocol-als-0"></span>[`als()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/als)
- <span id="inherited-BackendProtocol-agrep-1"></span>[`agrep()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/agrep)
- <span id="inherited-BackendProtocol-aglob-2"></span>[`aglob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aglob)
- <span id="inherited-BackendProtocol-aupload_files-3"></span>[`aupload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/aupload_files)
- <span id="inherited-BackendProtocol-adownload_files-4"></span>[`adownload_files()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/adownload_files)

## 相关指南 {#related-docs}

- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
- [定义托管的 Deep Agent](https://docs.langchain.com/langsmith/managed-deep-agents-agent-definition)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [按用户隔离存储数据](https://docs.langchain.com/langsmith/store-auth)
- [记忆](https://docs.langchain.com/oss/python/deepagents/memory)
