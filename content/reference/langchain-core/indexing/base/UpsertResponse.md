---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse"
title: "UpsertResponse"
qualifiedName: "langchain_core.indexing.base.UpsertResponse"
descriptionZh: "新增或更新操作的通用响应。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L434"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

新增或更新操作的通用响应。

按 ID 新增或更新内容的接口可以使用此响应。接口既可以接收调用方提供的 ID，也可以自行生成 ID，并分别返回成功与失败的 ID。

如果全部写入成功，`failed` 为空，`succeeded` 中的 ID 按输入文档的顺序排列。如果有写入失败且 ID 由接口生成，调用方就无法确定生成的 ID 对应哪条输入文档。为避免这种歧义，建议在写入前给文档设置 ID。

这是一个 `TypedDict`，两个列表字段均为必需。

## 签名 {#signature}

~~~python
class UpsertResponse(TypedDict):
    succeeded: list[str]
    failed: list[str]
~~~

## 继承关系 {#extends}

- `typing.TypedDict`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
UpsertResponse(
    *,
    succeeded: list[str],
    failed: list[str],
)
~~~

这里列的是类型声明所要求的字段。运行时构造的是普通字典，`TypedDict` 不对字段执行校验。

## 字段 {#properties}

- <span id="member-succeeded-0"></span>[`succeeded`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse/succeeded)：新增或更新成功的条目 ID。
- <span id="member-failed-1"></span>[`failed`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse/failed)：新增或更新失败的条目 ID。
