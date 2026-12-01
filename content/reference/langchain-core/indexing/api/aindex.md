---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/aindex"
title: "aindex"
qualifiedName: "langchain_core.indexing.api.aindex"
descriptionZh: "异步将文档写入向量存储或文档索引。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L635"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步将文档写入向量存储或文档索引。 [`RecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager) 记录已写入的文档，让下一次索引可以更新或清理过时的条目，并跳过无需重新写入的文档。内置编码器根据文档内容和元数据生成 ID，不使用传入文档的 `id`；要自定义生成规则，请传入 `key_encoder` 函数。

## 签名 {#signature}

~~~python
async def aindex(
    docs_source: BaseLoader | Iterable[Document] | AsyncIterator[Document],
    record_manager: RecordManager,
    vector_store: VectorStore | DocumentIndex,
    *,
    batch_size: int = 100,
    cleanup: Literal["incremental", "full", "scoped_full"] | None = None,
    source_id_key: str | Callable[[Document], str] | None = None,
    cleanup_batch_size: int = 1_000,
    force_update: bool = False,
    key_encoder: Literal["sha1", "sha256", "sha512", "blake2b"]
    | Callable[[Document], str] = "sha1",
    upsert_kwargs: dict[str, Any] | None = None,
) -> IndexingResult:
~~~

## 参数 {#parameters}

- <span id="docs_source"></span>`docs_source`：要索引的文档来源，可以是 [`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)、[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象组成的可迭代对象或文档的异步迭代器。
- <span id="record_manager"></span>`record_manager`：记录文档标识、来源 ID 及时间戳，用于判断哪些文档需要写入或清理。
- <span id="vector_store"></span>`vector_store`：索引目的地，可以是 [`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore) 或 [`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)。
- <span id="batch_size"></span>`batch_size`：每批索引的文档数，默认为 `100`。
- <span id="cleanup"></span>`cleanup`：旧文档的清理方式，默认为 `None`。详见下方的清理模式。
- <span id="source_id_key"></span>`source_id_key`：用于标识文档来源。可以传入元数据字段名，也可以传入接收文档并返回来源 ID 的函数；默认为 `None`。选择 `incremental` 或 `scoped_full` 时必须提供，并为每篇文档生成非 `None` 的值。
- <span id="cleanup_batch_size"></span>`cleanup_batch_size`：每批清理的文档数，默认为 `1000`。
- <span id="force_update"></span>`force_update`：即使记录已存在，也强制重新写入文档。更换嵌入向量后重新建立索引时可使用此项。默认为 `False`。
- <span id="key_encoder"></span>`key_encoder`：由文档生成 ID 的算法或自定义函数。内置算法对内容和元数据进行哈希。默认为 `sha1`；也支持 `sha256`、`sha512` 和 `blake2b`。此选项自 `langchain-core` 0.3.66 起提供。
- <span id="upsert_kwargs"></span>`upsert_kwargs`：传给 `VectorStore.aadd_documents()` 或 `DocumentIndex.aupsert()` 的额外关键字参数。默认不传入，可用 `upsert_kwargs={"vector_field": "embedding"}` 指定自定义向量字段。此选项自 `langchain-core` 0.3.10 起提供。

### 清理模式 {#cleanup-modes}

- `"incremental"`：在索引过程中逐批清理本次遇到的来源下未更新的文档，减少用户看到重复内容的可能性。
- `"full"`：所有文档写入后，清理本次加载未返回的旧文档。索引进行期间可能短暂存在重复内容。
- `"scoped_full"`：在全部文档写入后清理，但范围仅限本次遇到的来源 ID，且只清理其中未更新的文档。此模式自 `langchain-core` 0.3.25 起提供。
- `None`：不删除文档。

> **注意：** `full` 要求加载器返回完整数据集。如果只返回其中一部分，其余旧文档可能被误删。

在 `incremental` 模式下，同一个来源 ID 分布在多个批次会产生重复工作，但最终索引状态仍然正确。例如，一篇文档拆成 15 个分块，而批大小为 5，就会有 3 个批次处理同一个来源 ID。为减少重复工作，可以在资源允许的范围内增大批大小。

如果难以确定合适的批大小，或者加载器无法一次返回整个数据集，可考虑 `scoped_full`。此模式在内存中跟踪本次遇到的来源 ID；如果数据量超过约一千万篇文档，通常仍需要并行建立索引。

### 文档 ID 与哈希算法 {#key-encoders}

SHA-1 不具备抗碰撞性：不同的输入可以产生相同的键。新应用应选用其他内置算法或可靠的自定义编码函数。更换编码器时应同时换用新索引，避免同一文档以新旧两个 ID 重复出现。

## 返回值 {#returns}

[`IndexingResult`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult)：返回本次索引中新增、更新、删除和跳过的文档数量。

## 异常 {#raises}

- `ValueError`：清理模式不受支持；按来源清理时未提供 `source_id_key`，或文档的来源 ID 为 `None`；`source_id_key` 既不是字符串或可调用对象，也不是 `None`；向量存储没有提供 `adelete()` 和 `aadd_documents()`，或既未实现 `adelete()`，也没有实现可由其默认版本调用的 `delete()`。`batch_size` 小于等于零、内置编码器无法将元数据序列化为 JSON 时也会抛出此异常。
- `TypeError`：`vector_store` 既不是 `VectorStore`，也不是 `DocumentIndex`。
- `AssertionError`：在增量清理环节意外发现来源 ID 为 `None`。正常情况下前置校验会先拒绝此输入。
- [`IndexingException`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingException)：清理时，后端明确报告删除操作失败。

## 另请参阅 {#see-also}

- [`index()`](https://reference.langchain.com/python/langchain-core/indexing/api/index)
