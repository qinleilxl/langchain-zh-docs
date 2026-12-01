---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/caches/InMemoryCache"
title: "InMemoryCache"
qualifiedName: "langchain_core.caches.InMemoryCache"
descriptionZh: "将生成结果保存在当前进程内存中的缓存。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/caches.py#L155"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将生成结果保存在当前进程内存中的缓存。

使用 `(prompt, llm_string)` 二元组作为键。指定容量后，缓存写入前若已有 `maxsize` 项，会先删除最早插入的键；查询不会刷新插入顺序。这不是按最近使用时间淘汰的 LRU 缓存。

异步方法直接调用同一个内存实现，无须通过执行器调度，与同步方法读写的是同一份缓存。

## 签名 {#signature}

~~~python
InMemoryCache(
    *,
    maxsize: int | None = None,
) -> None
~~~

## 继承关系 {#extends}

[`BaseCache`](https://reference.langchain.com/python/langchain-core/caches/BaseCache)

## 参数 {#parameters}

- <span id="maxsize"></span>`maxsize`（`int | None`）：缓存的最大条目数。默认 `None` 表示无上限；达到上限后再写入会先移除最早插入的键。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, *, maxsize: int | None = None) -> None:
~~~

## 异常 {#raises}

`ValueError`：`maxsize` 小于或等于 `0`。

## 示例 {#description}

**原文勘误：** 上游两个 `llm_string` 字符串都缺少结尾的双引号。运行前请把两处改为 `llm_string="model='gpt-5.4-mini'",`；下方保留上游示例原样。

~~~python
from langchain_core.caches import InMemoryCache
from langchain_core.outputs import Generation

# Initialize cache
cache = InMemoryCache()

# Update cache
cache.update(
    prompt="What is the capital of France?",
    llm_string="model='gpt-5.4-mini',
    return_val=[Generation(text="Paris")],
)

# Lookup cache
result = cache.lookup(
    prompt="What is the capital of France?",
    llm_string="model='gpt-5.4-mini',
)
# result is [Generation(text="Paris")]
~~~

## 方法 {#methods}

- <span id="member-lookup-0"></span>[`lookup`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/lookup)：按提示和模型配置查询缓存。
- <span id="member-update-1"></span>[`update`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/update)：按提示和模型配置写入缓存。
- <span id="member-clear-2"></span>[`clear`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/clear)：清空缓存。
- <span id="member-alookup-3"></span>[`alookup`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/alookup)：异步按提示和模型配置查询缓存。
- <span id="member-aupdate-4"></span>[`aupdate`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/aupdate)：异步按提示和模型配置写入缓存。
- <span id="member-aclear-5"></span>[`aclear`](https://reference.langchain.com/python/langchain-core/caches/InMemoryCache/aclear)：异步清空缓存。
