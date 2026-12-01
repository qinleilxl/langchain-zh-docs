---
source: https://reference.langchain.com/python/langgraph/store
title: 存储
kind: module
descriptionZh: 浏览 LangGraph 存储接口和此主题列出的相关通道类型。
version: 1.2.22
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

存储可用于跨线程共享数据。键值存储接口、批量操作和内存实现见 [`langgraph.store`](https://reference.langchain.com/python/langgraph.store)。下方列出官方主题页展示的存储后端及通道接口。

<span id="section-classes"></span>

## 类 {#classes}

- [`BaseChannel`](https://reference.langchain.com/python/langgraph/channels/base/BaseChannel)：所有通道的基类。
- [`AsyncPostgresStore`](https://reference.langchain.com/python/langgraph.store.postgres/aio/AsyncPostgresStore)：基于 PostgreSQL 的异步存储，可通过 pgvector 启用向量搜索。其文档包含初始化和基本用法。

<span id="section-modules"></span>

## 模块 {#modules}

- [`langgraph.store.postgres.base`](https://reference.langchain.com/python/langgraph.store.postgres/base)
- [`langgraph.store.postgres.aio`](https://reference.langchain.com/python/langgraph.store.postgres/aio)

<span id="section-constants"></span>

## 常量和别名 {#constants}

- [`Value`](https://reference.langchain.com/python/langgraph/channels/base/Value)
- [`Update`](https://reference.langchain.com/python/langgraph/channels/base/Update)
- [`Checkpoint`](https://reference.langchain.com/python/langgraph/channels/base/Checkpoint)：通道检查点使用的类型参数。

<span id="functions"></span>
<span id="types"></span>
