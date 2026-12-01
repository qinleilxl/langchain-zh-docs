---
title: "GoogleGenerativeAIEmbeddings integration"
titleZh: "GoogleGenerativeAIEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/google_generative_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Gemini API 嵌入模型。"
integration:
  name: GoogleGenerativeAIEmbeddings
  featured: true
  pypi: langchain-google-genai
---

# GoogleGenerativeAIEmbeddings 集成

本页介绍如何在 LangChain 中使用 Google Generative AI 嵌入模型。有关 `GoogleGenerativeAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings)。

## 概览 {#overview}

> [!NOTE]
>
> `gemini-embedding-2-preview` 通过 Google GenAI SDK 的 `embed_content()` API 原生支持文本、图像、视频、音频和 PDF 输入。不过，LangChain 的 `Embeddings` 接口（`embed_query` / `embed_documents`）目前只接受文本输入。LangChain 计划在未来版本中加入多模态嵌入支持。目前如需处理多模态内容，请直接使用 [Google GenAI SDK](https://ai.google.dev/gemini-api/docs)。


### 集成详情 {#integration-details}

## 配置 {#setup}

要访问 Google Gemini 嵌入模型，请创建 Google Cloud 项目、启用 Generative Language API、获取 API 密钥，并安装 `langchain-google-genai` 集成包。

### 凭据 {#credentials}

前往 [Google AI Studio](https://aistudio.google.com/apikey) 注册并生成 API 密钥。详情请参阅 [Gemini API 密钥文档](https://ai.google.dev/gemini-api/docs/api-key)。之后设置 `GOOGLE_API_KEY` 环境变量：

```python
import getpass
import os

if not os.getenv("GOOGLE_API_KEY"):
    os.environ["GOOGLE_API_KEY"] = getpass.getpass("Enter your Google API key: ")
```

要自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Google Generative AI 集成位于 `langchain-google-genai` 包中：

```bash
pip install -qU langchain-google-genai
```

## 实例化 {#instantiation}

现在可以实例化模型对象并生成嵌入：

```python
from langchain_google_genai import GoogleGenerativeAIEmbeddings

embeddings = GoogleGenerativeAIEmbeddings(model="gemini-embedding-2-preview")
vector = embeddings.embed_query("hello, world!")
vector[:5]
```

```text
[-0.024917153641581535,
 0.012005362659692764,
 -0.003886754624545574,
 -0.05774897709488869,
 0.0020742062479257584]
```

### 降低输出维度 {#reduced-dimensionality}

`gemini-embedding-2-preview` 通过套娃表征学习（Matryoshka Representation Learning，MRL）支持灵活的输出维数。降低维数可节省存储空间、缩短延迟：

```python
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview",
    output_dimensionality=768,  # Suggested: 768, 1536, or 3072 (default)
)
vector = embeddings.embed_query("hello, world!")
len(vector)
```

```text
768
```

## 批量处理 {#batch}

也可以一次为多个字符串生成嵌入，提高处理速度：

```python
vectors = embeddings.embed_documents(
    [
        "Today is Monday",
        "Today is Tuesday",
        "Today is April Fools day",
    ]
)
len(vectors), len(vectors[0])
```

```text
(3, 768)
```

## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型对数据建立索引，并在之后检索数据。更详细的说明见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象对数据建立索引并执行检索。本例将在 `InMemoryVectorStore` 中索引并检索一份示例文档。

```python
# Create a vector store with a sample text
from langchain_core.vectorstores import InMemoryVectorStore

text = "LangChain is the framework for building context-aware reasoning applications"

vectorstore = InMemoryVectorStore.from_texts(
    [text],
    embedding=embeddings,
)

# Use the vectorstore as a retriever
retriever = vectorstore.as_retriever()

# Retrieve the most similar text
retrieved_documents = retriever.invoke("What is LangChain?")

# show the retrieved document's content
retrieved_documents[0].page_content
```

```text
'LangChain is the framework for building context-aware reasoning applications'
```

## 任务类型 {#task-type}

`GoogleGenerativeAIEmbeddings` 支持可选的 `task_type` 参数，目前只能使用以下值之一：

- `SEMANTIC_SIMILARITY`：为评估文本相似度生成经过优化的嵌入。
- `CLASSIFICATION`：为按预设标签对文本分类生成经过优化的嵌入。
- `CLUSTERING`：为按相似度对文本聚类生成经过优化的嵌入。
- `RETRIEVAL_DOCUMENT`、`RETRIEVAL_QUERY`、`QUESTION_ANSWERING` 和 `FACT_VERIFICATION`：为文档搜索或信息检索生成经过优化的嵌入。
- `CODE_RETRIEVAL_QUERY`：根据自然语言查询检索代码块，例如“对数组排序”或“反转链表”。代码块的嵌入使用 `RETRIEVAL_DOCUMENT` 计算。

默认情况下，`embed_documents` 使用 `RETRIEVAL_DOCUMENT`，`embed_query` 使用 `RETRIEVAL_QUERY`。如果显式提供任务类型，所有方法均会采用该值。

```bash
pip install -qU matplotlib scikit-learn
```

```python
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from sklearn.metrics.pairwise import cosine_similarity

query_embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview", task_type="RETRIEVAL_QUERY"
)
doc_embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview", task_type="RETRIEVAL_DOCUMENT"
)

q_embed = query_embeddings.embed_query("What is the capital of France?")
d_embed = doc_embeddings.embed_documents(
    ["The capital of France is Paris.", "Philipp likes to eat pizza."]
)

for i, d in enumerate(d_embed):
    print(f"Document {i + 1}:")
    print(f"Cosine similarity with query: {cosine_similarity([q_embed], [d])[0][0]}")
    print("---")
```

```text
Document 1:
Cosine similarity with query: 0.7892893360164779
---
Document 2:
Cosine similarity with query: 0.5438283285204146
---
```

## 其他配置 {#additional-configuration}

可以向 `GoogleGenerativeAIEmbeddings` 传入以下参数，自定义 SDK 的行为：

- `base_url`：API 客户端的自定义基础 URL，例如自定义端点。
- `output_dimensionality`：降低返回的嵌入维数，例如 `output_dimensionality=256`。
- `request_options`：请求选项字典，例如 `{"timeout": 10}`。
- `additional_headers`：API 请求中要附加的 HTTP 标头。
- `client_args`：传给底层 HTTP 客户端的其他参数。

---

## API 参考 {#api-reference}

有关 `GoogleGenerativeAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings)。
