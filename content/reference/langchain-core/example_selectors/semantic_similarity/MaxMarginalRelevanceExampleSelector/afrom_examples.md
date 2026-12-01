---
title: "afrom_examples"
kind: "method"
descriptionZh: "使用示例列表和嵌入接口异步创建少样本（k-shot）示例选择器。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.MaxMarginalRelevanceExampleSelector.afrom_examples"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/afrom_examples"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L321"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用示例列表和嵌入接口异步创建少样本（k-shot）示例选择器。

将示例值拼接成用于检索的文本，并将原始示例作为元数据交给向量存储类的 `afrom_texts()`。选择器会根据查询的最大边际相关性（MMR）动态挑选示例。

## 签名 {#signature}

~~~python
@classmethod
async def afrom_examples(
    cls,
    examples: list[dict[str, str]],
    embeddings: Embeddings,
    vectorstore_cls: type[VectorStore],
    *,
    k: int = 4,
    input_keys: list[str] | None = None,
    fetch_k: int = 20,
    example_keys: list[str] | None = None,
    vectorstore_kwargs: dict[str, Any] | None = None,
    **vectorstore_cls_kwargs: Any,
) -> MaxMarginalRelevanceExampleSelector
~~~

## 参数 {#parameters}

- <span id="examples"></span>`examples: list[dict[str, str]]`：要用于提示词的示例列表。
- <span id="embeddings"></span>`embeddings: Embeddings`：已经初始化的嵌入接口实例，例如 `OpenAIEmbeddings()`。
- <span id="vectorstore_cls"></span>`vectorstore_cls: type[VectorStore]`：要实例化的向量存储类，例如 FAISS 集成提供的 `FAISS` 类。
- <span id="k"></span>`k: int`（默认 `4`）：要选取的示例数量。
- <span id="input_keys"></span>`input_keys: list[str] | None`（默认 `None`）：可选的输入变量名列表。传入非空列表时，只使用选中的输入变量生成检索文本；否则使用所有变量。
- <span id="fetch_k"></span>`fetch_k: int`（默认 `20`）：交给最大边际相关性（MMR）算法重新排序的候选 `Document` 数量。
- <span id="example_keys"></span>`example_keys: list[str] | None`（默认 `None`）：可选的返回字段列表。传入非空列表时，仅保留这些字段；否则返回全部示例字段。
- <span id="vectorstore_kwargs"></span>`vectorstore_kwargs: dict[str, Any] | None`（默认 `None`）：继承自共用基类的相似度搜索选项。参数会存到选择器上，但 1.8.0 的最大边际相关性搜索不读取它。
- <span id="vectorstore_cls_kwargs"></span>`**vectorstore_cls_kwargs: Any`：传给向量存储构建方法的额外关键字参数，例如服务 URL。同步方法传给 `from_texts()`；异步方法传给 `afrom_texts()`。

## 返回值 {#returns}

`MaxMarginalRelevanceExampleSelector`：由向量存储支持的已初始化选择器实例。

## 异常 {#raises}

`KeyError`：示例缺少非空 `input_keys` 中选定的键。
