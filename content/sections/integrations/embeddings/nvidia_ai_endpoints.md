---
title: "NVIDIAEmbeddings integration"
titleZh: "NVIDIAEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/nvidia_ai_endpoints"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 NVIDIAEmbeddings 嵌入模型。"
integration:
  name: NVIDIAEmbeddings
  featured: true
  pypi: langchain-nvidia-ai-endpoints
---

# NVIDIAEmbeddings 集成

`langchain-nvidia-ai-endpoints` 包提供 LangChain 的聊天模型和嵌入集成。这些模型由 [NVIDIA AI Foundation Models](https://www.nvidia.com/en-us/ai-data-science/foundation-models/)提供支持，并托管在 [NVIDIA API Catalog](https://build.nvidia.com/) 上。

NVIDIA AI Foundation Models 由社区和 NVIDIA 构建，并针对 NVIDIA 加速的基础设施进行了性能优化。可以通过 API 调用 NVIDIA API Catalog 上的在线端点，由托管在 DGX 上的云计算环境快速返回结果。也可以借助 NVIDIA AI Enterprise 许可证所包含的 NVIDIA NIM，从 NVIDIA 的 API 目录下载模型。在本地运行模型时，企业可保留对自定义内容的所有权，并完全掌控自己的知识产权和 AI 应用。

NIM 微服务按模型或模型系列打包成容器镜像，并通过 [NVIDIA NGC Catalog](https://catalog.ngc.nvidia.com/)以 NGC 容器镜像的形式分发。NIM 微服务本质上是提供交互式 API 的容器，用于在 AI 模型上运行推理。

此示例演示如何通过 LangChain 的 `NVIDIAEmbeddings` 类调用受支持的 [NVIDIA Retrieval QA Embedding Model](https://build.nvidia.com/nvidia/embed-qa-4)，进行[检索增强生成](https://developer.nvidia.com/blog/build-enterprise-retrieval-augmented-generation-apps-with-nvidia-retrieval-qa-embedding-model/)。

有关如何通过此 API 访问聊天模型，请参阅 [ChatNVIDIA 文档](/oss/integrations/chat/nvidia_ai_endpoints)。

## 安装软件包 {#install-the-package}

```bash
pip install -qU langchain-nvidia-ai-endpoints
```

## 访问 NVIDIA API Catalog {#access-the-nvidia-api-catalog}

按以下步骤获取 NVIDIA API Catalog 的访问权限：

1. 在 [NVIDIA API Catalog](https://build.nvidia.com/) 注册免费账号并登录。
2. 点击个人资料图标，再点击 **API Keys**，打开密钥页面。
3. 点击 **Generate API Key**，打开生成密钥的窗口。
4. 点击 **Generate Key**。页面会显示 **API Key Granted**，并展示你的密钥。
5. 复制密钥并保存为 `NVIDIA_API_KEY`。
6. 使用下面的代码验证密钥。

```python
import getpass
import os

if os.environ.get("NVIDIA_API_KEY", "").startswith("nvapi-"):
    print("Valid NVIDIA_API_KEY already in environment. Delete to reset")
else:
    nvapi_key = getpass.getpass("NVAPI Key (starts with nvapi-): ")
    assert nvapi_key.startswith(
        "nvapi-"
    ), f"{nvapi_key[:5]}... is not a valid key"
    os.environ["NVIDIA_API_KEY"] = nvapi_key
```

现在可以用密钥访问 NVIDIA API Catalog 上的端点。

## 使用 API Catalog {#work-with-the-api-catalog}

初始化嵌入模型时，可以传入模型名称，例如下面的 `NV-Embed-QA`。如果不传参数，则使用默认模型。

```python
from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings

embedder = NVIDIAEmbeddings(model="NV-Embed-QA")
```

这是一个经过微调的 E5-large 模型，支持 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 接口中预期的方法，包括：

- `embed_query`：为一条示例查询生成查询嵌入。

- `embed_documents`：为供检索的文档列表生成段落嵌入。

- `aembed_query` / `aembed_documents`：上述方法的异步版本。

## 使用 NVIDIA NIM 微服务自行托管 {#self-host-with-nvidia-nim-microservices}

准备部署 AI 应用时，可以通过 NVIDIA NIM 自行托管模型。详情见 [NVIDIA NIM 微服务](https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/)。

以下代码连接到本地托管的 NIM 微服务。

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA, NVIDIAEmbeddings, NVIDIARerank

# connect to a chat NIM running at localhost:8000, specifying a model
llm = ChatNVIDIA(base_url="http://localhost:8000/v1", model="meta/llama3-8b-instruct")

# connect to an embedding NIM running at localhost:8080
embedder = NVIDIAEmbeddings(base_url="http://localhost:8080/v1")

# connect to a reranking NIM running at localhost:2016
ranker = NVIDIARerank(base_url="http://localhost:2016/v1")
```

### 相似度 {#similarity}

下面用这些数据做一个简单的相似度测试：

**查询：**

- 堪察加的天气怎么样？

- 意大利以哪些食物闻名？

- 我叫什么名字？我猜你不记得了……

- 人生到底有什么意义？

- 人生的意义就是开心 :D

**文档：**

- 堪察加气候寒冷，冬季漫长而严酷。

- 意大利以意面、披萨、意式冰淇淋和浓缩咖啡闻名。

- 我记不住个人姓名，只能提供信息。

- 每个人对人生目标的理解不同，很多人认为那是实现自我。

- 享受生活中的点滴确实是个很好的态度。

### 逐条生成嵌入 {#embedding-runtimes}

```python
print("\nSequential Embedding: ")
q_embeddings = [
    embedder.embed_query("What's the weather like in Komchatka?"),
    embedder.embed_query("What kinds of food is Italy known for?"),
    embedder.embed_query("What's my name? I bet you don't remember..."),
    embedder.embed_query("What's the point of life anyways?"),
    embedder.embed_query("The point of life is to have fun :D"),
]
print("Shape:", (len(q_embeddings), len(q_embeddings[0])))
```

### 文档嵌入 {#document-embedding}

```python
print("\nBatch Document Embedding: ")
d_embeddings = embedder.embed_documents(
    [
        "Komchatka's weather is cold, with long, severe winters.",
        "Italy is famous for pasta, pizza, gelato, and espresso.",
        "I can't recall personal names, only provide information.",
        "Life's purpose varies, often seen as personal fulfillment.",
        "Enjoying life's moments is indeed a wonderful approach.",
    ]
)
print("Shape:", (len(d_embeddings), len(d_embeddings[0])))
```

生成嵌入后，可以简单比较结果的相似度，看看检索任务会把哪些文档找出来作为合理的答案：

```python
pip install -qU  matplotlib scikit-learn
```

```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# Compute the similarity matrix between q_embeddings and d_embeddings
cross_similarity_matrix = cosine_similarity(
    np.array(q_embeddings),
    np.array(d_embeddings),
)

# Plotting the cross-similarity matrix
plt.figure(figsize=(8, 6))
plt.imshow(cross_similarity_matrix, cmap="Greens", interpolation="nearest")
plt.colorbar()
plt.title("Cross-Similarity Matrix")
plt.xlabel("Query Embeddings")
plt.ylabel("Document Embeddings")
plt.grid(True)
plt.show()
```

回顾一下，发送给系统的查询和文档如下：

**查询：**

- 堪察加的天气怎么样？

- 意大利以哪些食物闻名？

- 我叫什么名字？我猜你不记得了……

- 人生到底有什么意义？

- 人生的意义就是开心 :D

**文档：**

- 堪察加气候寒冷，冬季漫长而严酷。

- 意大利以意面、披萨、意式冰淇淋和浓缩咖啡闻名。

- 我记不住个人姓名，只能提供信息。

- 每个人对人生目标的理解不同，很多人认为那是实现自我。

- 享受生活中的点滴确实是个很好的态度。

## 截断 {#truncation}

嵌入模型通常有固定的上下文窗口，决定最多能为多少个输入 token 生成嵌入。这个上限可能是模型能接收的最大 token 数，也可能是一个实际有效的上限，超过它会降低嵌入的准确性。

模型处理的是 token，应用通常处理的是文本，因此应用不一定容易判断输入是否超出模型的 token 上限。默认情况下，输入过长会抛出异常。

为此，NVIDIA NIM（API Catalog 或本地部署）提供了 `truncate` 参数，可在输入过长时由服务端截断。

`truncate` 有三个选项：

- `"NONE"`：默认值。输入过长时抛出异常。
- `"START"`：服务端从输入的开头（左侧）丢弃多余的 token。
- `"END"`：服务端从输入的末尾（右侧）丢弃多余的 token。

```python
long_text = "AI is amazing, amazing is " * 100
```

```python
strict_embedder = NVIDIAEmbeddings()
try:
    strict_embedder.embed_query(long_text)
except Exception as e:
    print("Error:", e)
```

```python
truncating_embedder = NVIDIAEmbeddings(truncate="END")
truncating_embedder.embed_query(long_text)[:5]
```

## RAG 检索 {#rag-retrieval}

以下代码改编自 [LangChain 表达式语言检索示例](/oss/langchain/retrieval)的第一个例子，使用 AI Foundation Models 中的 [Mixtral 8x7B Instruct](https://catalog.ngc.nvidia.com/orgs/nvidia/teams/ai-foundation/models/mixtral-8x7b) 和 [NVIDIA Retrieval QA Embedding](https://catalog.ngc.nvidia.com/orgs/nvidia/teams/ai-foundation/models/nvolve-40k)。这两个模型均可在各自的试用环境中使用。原教程后续的例子也能正常运行，可以继续用这些模型试一试。

> [!TIP]
> 建议用 Mixtral 做内部推理，例如按指令提取数据或选择工具；最后再用 Llama-Chat，根据历史记录和上下文，为用户给出一条简明、贴合其需求的答复。

```python
pip install -qU  langchain faiss-cpu tiktoken langchain-community
```

> [!WARNING]
> `langchain-community` 包已不再维护。从 `langchain_community` 导入模块的示例可能已过时或无法运行，请谨慎使用。

```python
from operator import itemgetter

from langchain_community.vectorstores import FAISS
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_nvidia_ai_endpoints import ChatNVIDIA
```

```python
vectorstore = FAISS.from_texts(
    ["harrison worked at kensho"],
    embedding=NVIDIAEmbeddings(model="NV-Embed-QA"),
)
retriever = vectorstore.as_retriever()

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "Answer solely based on the following context:\n<Documents>\n{context}\n</Documents>",
        ),
        ("user", "{question}"),
    ]
)

model = ChatNVIDIA(model="ai-mixtral-8x7b-instruct")

chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt
    | model
    | StrOutputParser()
)

chain.invoke("where did harrison work?")
```

```python
prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "Answer using information solely based on the following context:\n<Documents>\n{context}\n</Documents>"
            "\nSpeak only in the following language: {language}",
        ),
        ("user", "{question}"),
    ]
)

chain = (
    {
        "context": itemgetter("question") | retriever,
        "question": itemgetter("question"),
        "language": itemgetter("language"),
    }
    | prompt
    | model
    | StrOutputParser()
)

chain.invoke({"question": "where did harrison work", "language": "italian"})
```

## 相关主题 {#related-topics}

- [`langchain-nvidia-ai-endpoints` 包的 `README`](https://github.com/langchain-ai/langchain-nvidia/blob/main/libs/ai-endpoints/README.md)
- [面向大语言模型（LLM）的 NVIDIA NIM 概览](https://docs.nvidia.com/nim/large-language-models/latest/introduction.html)
- [NeMo Retriever Embedding NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-embedding/latest/overview.html)
- [NeMo Retriever Reranking NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-reranking/latest/overview.html)
- [`ChatNVIDIA` 模型](/oss/integrations/chat/nvidia_ai_endpoints)
- [NVIDIA 提供方页面](/oss/integrations/providers/nvidia)
