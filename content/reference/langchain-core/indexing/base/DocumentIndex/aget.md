---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/aget"
title: "aget"
qualifiedName: "langchain_core.indexing.base.DocumentIndex.aget"
descriptionZh: "异步按 ID 获取文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L631"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按 ID 获取文档。

遇到不存在或重复的 ID 时，返回的文档数可能少于请求数量。不应假定文档的返回顺序与输入 ID 一致，应通过返回文档的 `id` 字段对应结果。未找到部分或全部 ID 时不应抛出异常。

异步接口默认通过执行器调用相应的同步方法。

## 签名 {#signature}

~~~python
async def aget(
        self,
        ids: Sequence[str],
        /,
        **kwargs: Any,
    ) -> list[Document]:
~~~

## 参数 {#parameters}

- <span id="ids"></span>`ids`：要查找的 ID 序列。此参数只能按位置传入。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。由后端实现解释。

## 返回值 {#returns}

`list[Document]`：找到的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象列表。
