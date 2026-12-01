---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager"
title: "InMemoryRecordManager"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager"
descriptionZh: "供测试使用的内存记录管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L240"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供测试使用的内存记录管理器。

将记录保存在当前实例的字典中，不创建数据库表，也不持久化记录。此实现面向测试，使用本机系统时间，不提供数据库时钟的保证。

## 签名 {#signature}

~~~python
InMemoryRecordManager(namespace: str)
~~~

## 参数 {#parameters}

- <span id="namespace"></span>`namespace`：记录管理器的命名空间。

## 继承关系 {#extends}

- [`RecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager)

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, namespace: str) -> None:
~~~

将传入的命名空间保存到实例。同时为实例初始化一个空记录字典。

## 属性 {#properties}

- <span id="member-records-0"></span>[`records`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/records)：由记录键映射到分组和写入时间的字典。
- <span id="member-namespace-1"></span>[`namespace`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/namespace)：初始化该内存记录管理器时传入的命名空间。

## 方法 {#methods}

- <span id="member-create_schema-0"></span>[`create_schema()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/create_schema)：初始化内存记录结构。
- <span id="member-acreate_schema-1"></span>[`acreate_schema()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/acreate_schema)：异步初始化内存记录结构。
- <span id="member-get_time-2"></span>[`get_time()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/get_time)：获取本机系统的浮点时间戳。
- <span id="member-aget_time-3"></span>[`aget_time()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/aget_time)：通过异步接口获取本机系统的浮点时间戳。
- <span id="member-update-4"></span>[`update()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/update)：按键新增或更新记录。
- <span id="member-aupdate-5"></span>[`aupdate()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/aupdate)：异步按键新增或更新记录。
- <span id="member-exists-6"></span>[`exists()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/exists)：检查给定的键是否已有记录。
- <span id="member-aexists-7"></span>[`aexists()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/aexists)：异步检查给定的键是否已有记录。
- <span id="member-list_keys-8"></span>[`list_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/list_keys)：按条件筛选并列出匹配的记录键。
- <span id="member-alist_keys-9"></span>[`alist_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/alist_keys)：异步按条件筛选并列出匹配的记录键。
- <span id="member-delete_keys-10"></span>[`delete_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/delete_keys)：删除给定键对应的记录。
- <span id="member-adelete_keys-11"></span>[`adelete_keys()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/adelete_keys)：异步删除给定键对应的记录。
