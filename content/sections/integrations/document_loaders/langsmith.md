---
title: "LangSmithLoader integration"
titleZh: "LangSmith 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/langsmith"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LangSmithLoader 文档加载器。"
integration:
  name: LangSmithLoader
---

# LangSmith 文档加载器集成


本指南简要介绍如何使用 `LangSmithLoader` [文档加载器](/oss/integrations/document_loaders)。有关 `LangSmithLoader` 的全部功能和配置，请参阅 [API 参考](https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 本地运行 | 可序列化 | JS 支持 |
| :--- | :--- | :---: | :---: |  :---: |
| `LangSmithLoader` | [`langchain-core`](https://reference.langchain.com/python/langchain-core) | ❌ | ❌ | ❌ |

### 加载器功能 {#loader-features}

| 来源 | 惰性加载 | 原生异步 |
| :---: | :---: | :---: |
| `LangSmithLoader` | ✅ | ❌ |

## 配置 {#setup}

使用 LangSmith 文档加载器需要安装 `langchain-core`、创建 [LangSmith](https://langsmith.com) 账户并获取 API 密钥。

### 凭据 {#credentials}

在 [langsmith.com](https://langsmith.com) 注册并生成 API 密钥，然后设置 LANGSMITH_API_KEY 环境变量：

```python
import getpass
import os

if not os.environ.get("LANGSMITH_API_KEY"):
    os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

若希望自动记录详细的追踪信息，可以一并启用 LangSmith 追踪：

```python
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

安装 `langchain-core`：

```python
pip install -qU langchain-core
```

### 克隆示例数据集 {#clone-example-dataset}

这个示例会克隆并加载一个公开的 LangSmith 数据集。克隆会在你的 LangSmith 个人账户中创建该数据集的副本；只有你拥有个人副本的数据集才可以通过加载器加载。

```python
from langsmith import Client as LangSmithClient

ls_client = LangSmithClient()

dataset_name = "LangSmith Few Shot Datasets Notebook"
dataset_public_url = (
    "https://smith.langchain.com/public/55658626-124a-4223-af45-07fb774a6212/d"
)

ls_client.clone_public_dataset(dataset_public_url)
```

## 初始化 {#initialization}

现在可以实例化文档加载器并加载文档：

```python
from langchain_core.document_loaders import LangSmithLoader

loader = LangSmithLoader(
    dataset_name=dataset_name,
    content_key="question",
    limit=50,
    # format_content=...,
    # ...
)
```

## 加载 {#load}

```python
docs = loader.load()
print(docs[0].page_content)
```

```text
Show me an example using Weaviate, but customizing the vectorStoreRetriever to return the top 10 k nearest neighbors.
```

```python
print(docs[0].metadata["inputs"])
```

```python
{'question': 'Show me an example using Weaviate, but customizing the vectorStoreRetriever to return the top 10 k nearest neighbors. '}
```

```python
print(docs[0].metadata["outputs"])
```

```python
{'answer': 'To customize the Weaviate client and return the top 10 k nearest neighbors, you can utilize the `as_retriever` method with the appropriate parameters. Here\'s how you can achieve this:\n\n\`\`\`python\n# Assuming you have imported the necessary modules and classes\n\n# Create the Weaviate client\nclient = weaviate.Client(url=os.environ["WEAVIATE_URL"], ...)\n\n# Initialize the Weaviate wrapper\nweaviate = Weaviate(client, index_name, text_key)\n\n# Customize the client to return top 10 k nearest neighbors using as_retriever\ncustom_retriever = weaviate.as_retriever(\n    search_type="similarity",\n    search_kwargs={\n        \'k\': 10  # Customize the value of k as needed\n    }\n)\n\n# Now you can use the custom_retriever to perform searches\nresults = custom_retriever.search(query, ...)\n\`\`\`'}
```

```python
list(docs[0].metadata.keys())
```

```python
['dataset_id',
 'inputs',
 'outputs',
 'metadata',
 'id',
 'created_at',
 'modified_at',
 'runs',
 'source_run_id']
```

## 惰性加载 {#lazy-load}

```python
page = []
for doc in loader.lazy_load():
    page.append(doc)
    if len(page) >= 10:
        # do some paged operation, e.g.
        # index.upsert(page)
        # page = []
        break
len(page)
```

```text
10
```

---
