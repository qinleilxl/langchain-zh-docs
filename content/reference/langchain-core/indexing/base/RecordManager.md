---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager"
title: "RecordManager"
qualifiedName: "langchain_core.indexing.base.RecordManager"
descriptionZh: "记录已写入文档和写入时间的抽象接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

记录已写入文档和写入时间的抽象接口。

LangChain 索引 API 使用记录管理器追踪写入向量存储的文档及其写入时间。每次索引时，API 计算文档的哈希值，再把哈希值、写入时间和来源 ID 一起存入记录管理器。后续运行可以用这些记录区分新文档和已索引的文档，避免重复写入，也能清理过时的文档。

记录管理器可配合多种向量存储使用。后端只需支持按 ID 写入和删除文档。

这个抽象有两项约束：

1. 索引 API 根据时间戳区分新旧记录，所以时间戳必须单调递增。应由存储数据的服务器提供时间，以降低时钟偏差造成的问题。
2. 记录管理器独立于向量存储，两者组成分布式系统，可能出现数据不一致。例如，写入记录管理器成功，但相应的向量存储写入失败。

## 签名 {#signature}

~~~python
RecordManager(namespace: str)
~~~

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`：记录管理器的命名空间。

## 继承关系 {#extends}

- `abc.ABC`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
        self,
        namespace: str,
    ) -> None:
~~~

将传入的命名空间保存到实例。

## 属性 {#properties}

- <span id="member-namespace-0"></span>[`namespace`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/namespace)：初始化记录管理器时传入的命名空间。

## 方法 {#methods}

- <span id="member-create_schema-0"></span>[`create_schema()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/create_schema)：初始化记录管理器所需的数据库结构。
- <span id="member-acreate_schema-1"></span>[`acreate_schema()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/acreate_schema)：异步初始化记录管理器所需的数据库结构。
- <span id="member-get_time-2"></span>[`get_time()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/get_time)：获取服务器当前的高精度时间戳。
- <span id="member-aget_time-3"></span>[`aget_time()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/aget_time)：异步获取服务器当前的高精度时间戳。
- <span id="member-update-4"></span>[`update()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/update)：按键新增或更新记录。
- <span id="member-aupdate-5"></span>[`aupdate()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/aupdate)：异步按键新增或更新记录。
- <span id="member-exists-6"></span>[`exists()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/exists)：检查给定的键是否已有记录。
- <span id="member-aexists-7"></span>[`aexists()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/aexists)：异步检查给定的键是否已有记录。
- <span id="member-list_keys-8"></span>[`list_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/list_keys)：按条件筛选并列出匹配的记录键。
- <span id="member-alist_keys-9"></span>[`alist_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/alist_keys)：异步按条件筛选并列出匹配的记录键。
- <span id="member-delete_keys-10"></span>[`delete_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/delete_keys)：删除给定键对应的记录。
- <span id="member-adelete_keys-11"></span>[`adelete_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/adelete_keys)：异步删除给定键对应的记录。
