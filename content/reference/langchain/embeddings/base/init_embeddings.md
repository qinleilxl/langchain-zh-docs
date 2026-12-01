---
source: "https://reference.langchain.com/python/langchain/embeddings/base/init_embeddings"
title: "init_embeddings"
kind: "function"
descriptionZh: "根据模型名和可选的提供商参数初始化嵌入模型。"
qualifiedName: "langchain.embeddings.base.init_embeddings"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/embeddings/base.py#L191"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据模型名和可选的提供商参数初始化嵌入模型。

## 签名 {#signature}

```python
init_embeddings(
    model: str,
    *,
    provider: str | None = None,
    **kwargs: Any,
) -> Embeddings
```

> [!NOTE]
> 使用前须安装相应的集成包，例如 `pip install langchain-openai`。包名见下方的 [`provider`](#provider) 参数。可通过 `**kwargs` 传入哪些参数，请查阅相应的[嵌入模型集成文档](/sections/integrations/embeddings/)。

上面的签名以 Python 源码为准。`**kwargs` 是额外关键字参数，不是名为 `kwargs` 的单独参数。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="model"></span>`model` | `str` | 是 | 模型名。可以使用 `"{model_provider}:{model}"` 格式合并提供商和模型名，例如 `"openai:text-embedding-3-small"`。 |
| <span id="provider"></span>`provider` | `str \| None` | 否 | 若 `model` 未包含提供商前缀，请单独指定提供商。默认值为 `None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 额外参数会原样传给具体嵌入模型的构造函数。可用参数因模型和提供商而异，不传则为空。 |

| `provider` | 所需集成包 |
| --- | --- |
| `openai` | [`langchain-openai`](/sections/integrations/providers/openai/) |
| `azure_ai` | [`langchain-azure-ai`](/sections/integrations/providers/microsoft/) |
| `azure_openai` | [`langchain-openai`](/sections/integrations/providers/openai/) |
| `bedrock` | [`langchain-aws`](/sections/integrations/providers/aws/) |
| `cohere` | [`langchain-cohere`](/sections/integrations/providers/cohere/) |
| `google_vertexai` | [`langchain-google-vertexai`](/sections/integrations/providers/google/) |
| `huggingface` | [`langchain-huggingface`](/sections/integrations/providers/huggingface/) |
| `mistralai` | [`langchain-mistralai`](/sections/integrations/providers/mistralai/) |
| `ollama` | [`langchain-ollama`](/sections/integrations/providers/ollama/) |

在此处对应的 LangChain 1.5.0 源码中，还可使用 `google_genai`，对应 [`langchain-google-genai`](/sections/integrations/providers/google/)。

## 返回值 {#returns}

[`Embeddings`](/reference/python/langchain-core/embeddings/embeddings/Embeddings/) 实例，可用于生成文本的嵌入向量。

## 异常 {#raises}

- `ValueError`：模型名为空，或无法确定提供商，或指定的提供商不受支持。
- `ImportError`：所需的提供商集成包未安装或无法导入。

## 示例 {#description}

```python
# pip install langchain langchain-openai

# Using a model string
model = init_embeddings("openai:text-embedding-3-small")
model.embed_query("Hello, world!")

# Using explicit provider
model = init_embeddings(model="text-embedding-3-small", provider="openai")
model.embed_documents(["Hello, world!", "Goodbye, world!"])

# With additional parameters
model = init_embeddings("openai:text-embedding-3-small", api_key="sk-...")
```

此函数在 `langchain` 0.3.9 中新增。

## 相关文档 {#related-docs}

- [评估复杂智能体（英文）](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- [使用自定义存储（英文）](https://docs.langchain.com/langsmith/custom-store)
- [记忆](/sections/langgraph/add-memory/)
- [存储](/sections/langgraph/stores/)
- [LangChain v1 新特性（英文）](https://docs.langchain.com/oss/python/releases/langchain-v1)
