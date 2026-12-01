---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore/amdelete"
title: "amdelete"
qualifiedName: "langchain_core.stores.InMemoryBaseStore.amdelete"
descriptionZh: "以异步接口从内存字典批量删除。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py#L206"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以异步接口从内存字典批量删除。

直接调用同步的 `mdelete()`，跳过不存在的键，不使用执行器。

## 签名 {#signature}

~~~python
async def amdelete(self, keys: Sequence[str]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="keys"></span>`keys` | `Sequence[str]` | 是 | 要删除的键序列。 |

## 返回值 {#returns}

`None`。
