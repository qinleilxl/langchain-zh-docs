---
title: "LangSmithLoader"
kind: "class"
descriptionZh: "将 LangSmith 数据集示例加载为 Document 对象。"
qualifiedName: "langchain_core.document_loaders.langsmith.LangSmithLoader"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/langsmith.py#L17"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将 LangSmith 数据集示例加载为 `Document` 对象。

加载器根据示例的输入生成文档正文，并将完整的示例写入 `Document.metadata`。可以用这些文档创建少样本示例检索器。

## 示例：惰性加载 {#example}

~~~python
from langchain_core.document_loaders import LangSmithLoader

loader = LangSmithLoader(dataset_id="...", limit=100)
docs = []
for doc in loader.lazy_load():
    docs.append(doc)
~~~

文档列表的结构如下：

~~~python
# -> [Document("...", metadata={"inputs": {...}, "outputs": {...}, ...}), ...]
~~~

## 签名 {#signature}

~~~python
LangSmithLoader(
    *,
    dataset_id: uuid.UUID | str | None = None,
    dataset_name: str | None = None,
    example_ids: Sequence[uuid.UUID | str] | None = None,
    as_of: dt.datetime | str | None = None,
    splits: Sequence[str] | None = None,
    inline_s3_urls: bool = True,
    offset: int = 0,
    limit: int | None = None,
    metadata: dict[str, Any] | None = None,
    filter: str | None = None,
    content_key: str = "",
    format_content: Callable[..., str] | None = None,
    client: LangSmithClient | None = None,
    **client_kwargs: Any,
) -> None
~~~

## 参数 {#parameters}

- <span id="dataset_id"></span>`dataset_id: uuid.UUID | str | None`（默认 `None`）：按数据集 ID 筛选；可传入 UUID 或字符串。
- <span id="dataset_name"></span>`dataset_name: str | None`（默认 `None`）：按数据集名称筛选。
- <span id="content_key"></span>`content_key: str`（默认 `''`）：从示例的 `inputs` 中提取正文时使用的键。点号表示下一层键，例如 `content_key="first.second"` 会取出 `example.inputs["first"]["second"]`，再交给 `format_content`。空字符串表示取整个 `inputs`。
- <span id="format_content"></span>`format_content: Callable[..., str] | None`（默认 `None`）：将提取出的值转换为正文字符串的函数。默认直接返回字符串；对其他值优先使用带缩进的 JSON 编码，编码失败时使用 `str()`。
- <span id="example_ids"></span>`example_ids: Sequence[uuid.UUID | str] | None`（默认 `None`）：按一组示例 ID 筛选。
- <span id="as_of"></span>`as_of: dt.datetime | str | None`（默认 `None`）：数据集版本的标签或时间戳；只返回指定版本当时存在的示例。
- <span id="splits"></span>`splits: Sequence[str] | None`（默认 `None`）：限制到指定的数据集划分，例如 `train`、`test` 或 `validation`。
- <span id="inline_s3_urls"></span>`inline_s3_urls: bool`（默认 `True`）：是否让 LangSmith 在返回结果中内联 S3 URL；此选项直接传给客户端的 `list_examples()`。
- <span id="offset"></span>`offset: int`（默认 `0`）：从指定偏移量开始读取示例。
- <span id="limit"></span>`limit: int | None`（默认 `None`）：最多返回的示例数量；`None` 表示不指定上限。
- <span id="metadata"></span>`metadata: dict[str, Any] | None`（默认 `None`）：用于筛选示例的元数据条件。此参数不是输出 `Document.metadata` 的内容。
- <span id="filter"></span>`filter: str | None`（默认 `None`）：用于筛选示例的结构化过滤表达式。
- <span id="client"></span>`client: LangSmithClient | None`（默认 `None`）：已有的 LangSmith 客户端。未传入时，使用额外的关键字参数构造客户端。
- <span id="client_kwargs"></span>`**client_kwargs: Any`：传给 LangSmith 客户端构造函数的额外关键字参数。仅在未指定 `client` 时传入。

## 基类 {#extends}

[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    *,
    dataset_id: uuid.UUID | str | None = None,
    dataset_name: str | None = None,
    example_ids: Sequence[uuid.UUID | str] | None = None,
    as_of: dt.datetime | str | None = None,
    splits: Sequence[str] | None = None,
    inline_s3_urls: bool = True,
    offset: int = 0,
    limit: int | None = None,
    metadata: dict[str, Any] | None = None,
    filter: str | None = None,  # noqa: A002
    content_key: str = "",
    format_content: Callable[..., str] | None = None,
    client: LangSmithClient | None = None,
    **client_kwargs: Any,
) -> None
~~~

## 异常 {#raises}

`ValueError`：同时传入了 `client` 和至少一个附加客户端关键字参数。

## 属性 {#properties}

- <span id="member-content_key-0"></span>[`content_key`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/content_key)：用于查找示例输入的键路径。
- <span id="member-format_content-1"></span>[`format_content`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/format_content)：将选出的示例输入转换为正文字符串的函数。
- <span id="member-dataset_id-2"></span>[`dataset_id`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/dataset_id)：筛选示例所用的数据集 ID。
- <span id="member-dataset_name-3"></span>[`dataset_name`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/dataset_name)：筛选示例所用的数据集名称。
- <span id="member-example_ids-4"></span>[`example_ids`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/example_ids)：用于筛选的示例 ID 序列。
- <span id="member-as_of-5"></span>[`as_of`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/as_of)：读取示例时指定的数据集版本。
- <span id="member-splits-6"></span>[`splits`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/splits)：限制示例来源的数据集划分。
- <span id="member-inline_s3_urls-7"></span>[`inline_s3_urls`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/inline_s3_urls)：传给 LangSmith 的 S3 URL 内联选项。
- <span id="member-offset-8"></span>[`offset`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/offset)：读取示例的起始偏移量。
- <span id="member-limit-9"></span>[`limit`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/limit)：可返回的最大示例数。
- <span id="member-metadata-10"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/metadata)：用于筛选示例的元数据条件。
- <span id="member-filter-11"></span>[`filter`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/filter)：筛选示例的结构化表达式。

## 方法 {#methods}

- <span id="member-lazy_load-0"></span>[`lazy_load`](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/lazy_load)：逐个将 LangSmith 示例转换为文档。

## 继承自 `BaseLoader` {#inherited-baseloader}

- <span id="inherited-BaseLoader-load-0"></span>[`load`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load)：一次性读取全部文档。
- <span id="inherited-BaseLoader-aload-1"></span>[`aload`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/aload)：异步读取全部文档。
- <span id="inherited-BaseLoader-load_and_split-2"></span>[`load_and_split`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load_and_split)：加载文档并将其切分为文档分块。
- <span id="inherited-BaseLoader-alazy_load-3"></span>[`alazy_load`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/alazy_load)：异步地按需产出文档。

## 相关文档 {#related-docs}

- [LangSmithLoader 集成指南](https://docs.langchain.com/oss/python/integrations/document_loaders/langsmith)
