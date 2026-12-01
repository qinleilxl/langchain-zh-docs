---
title: "OllamaEmbeddings integration"
titleZh: "OllamaEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/ollama"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OllamaEmbeddings 嵌入模型。"
integration:
  name: OllamaEmbeddings
  featured: true
  pypi: langchain-ollama
---

# OllamaEmbeddings 集成

本页介绍如何使用 LangChain 接入 Ollama 嵌入模型。有关 `OllamaEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-ollama/embeddings/OllamaEmbeddings)。

## 配置 {#setup}

先按照 [Ollama 的说明](https://github.com/ollama/ollama?tab=readme-ov-file#ollama)配置并运行本地 Ollama 实例：

* 在支持的平台上[下载](https://ollama.ai/download)并安装 Ollama，包括适用于 Linux 的 Windows 子系统（WSL）、macOS 和 Linux。
  * 在 macOS 上，可用 Homebrew 执行 `brew install ollama` 来安装，再用 `brew services start ollama` 启动服务。
* 使用 `ollama pull <name-of-model>` 拉取可用的大语言模型。
  * 在[模型库](https://ollama.ai/library)查看可用模型。
  * 例如，运行 `ollama pull llama3`。
* 上述命令会下载带默认标签的模型版本。默认标签通常指向最新且参数量最小的模型。

> 在 macOS 上，模型下载到 `~/.ollama/models`。
>
> 在 Linux（或 WSL）上，模型存储在 `/usr/share/ollama/.ollama/models`。

* 如需指定模型版本，可以运行 `ollama pull vicuna:13b-v1.5-16k-q4_0` 之类的命令（这个例子可以参考 [`Vicuna` 的标签列表](https://ollama.ai/library/vicuna/tags)）。
* 使用 `ollama list` 查看已拉取的全部模型。
* 使用 `ollama run <name-of-model>` 从命令行直接与模型对话。
* 更多命令见 [Ollama 文档](https://github.com/ollama/ollama/tree/main/docs)，也可以在终端运行 `ollama help` 查看可用命令。

如需自动追踪模型调用，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

LangChain 的 Ollama 集成由 `langchain-ollama` 包提供：

```python
pip install -qU langchain-ollama
```

## 实例化 {#instantiation}

现在可以实例化模型，生成嵌入：

```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(
    model="llama3",
)
```

如果所用模型支持调整输出维度（例如 `qwen3-embedding`），可用 `dimensions` 参数指定：

```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(
    model="qwen3-embedding:8b",
    dimensions=1024,
)
```

## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型为数据建立索引，也用它生成后续检索所用的查询向量。详细步骤见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象建立索引并执行检索。本例会把一份示例文档存入 `InMemoryVectorStore`，再从中检索这份文档。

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

# Show the retrieved document's content
print(retrieved_documents[0].page_content)
```

```text
LangChain is the framework for building context-aware reasoning applications
```

## 直接使用 {#direct-usage}

向量存储和检索器在底层分别调用 `embeddings.embed_documents(...)` 和 `embeddings.embed_query(...)`，为 `from_texts` 写入的文本和检索时传给 `invoke` 的查询生成嵌入。

也可以根据需要直接调用这些方法来获取嵌入。

### 嵌入单条文本 {#embed-single-texts}

使用 `embed_query` 为单条文本或单份文档生成嵌入：

```python
single_vector = embeddings.embed_query(text)
print(str(single_vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.0039849705, 0.023019705, -0.001768838, -0.0058736936, 0.00040999008, 0.017861595, -0.011274585,
```

### 嵌入多条文本 {#embed-multiple-texts}

使用 `embed_documents` 为多条文本生成嵌入：

```python
text2 = (
    "LangGraph is a library for building stateful, multi-actor applications with LLMs"
)
two_vectors = embeddings.embed_documents([text, text2])
for vector in two_vectors:
    print(str(vector)[:100])  # Show the first 100 characters of the vector
```

```text
[-0.0039849705, 0.023019705, -0.001768838, -0.0058736936, 0.00040999008, 0.017861595, -0.011274585,
[-0.0066985516, 0.009878328, 0.008019467, -0.009384944, -0.029560851, 0.025744654, 0.004872892, -0.0
```

---

## API 参考 {#api-reference}

有关 `OllamaEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-ollama/embeddings/OllamaEmbeddings)。
