---
title: "Google memorystore for Redis integration"
titleZh: "Google Memorystore for Redis 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_memorystore_redis"
status: "translated"
descriptionZh: "使用 Google Memorystore for Redis 文档加载器"
integration:
  name: Google memorystore for Redis
  pypi: langchain-google-memorystore-redis
---

# Google Memorystore for Redis 文档加载器集成


> [Google Memorystore for Redis](https://cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview) 是一项基于 Redis 内存数据存储的全托管服务，可构建数据访问延迟低于一毫秒的应用缓存。借助 Memorystore for Redis 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何在 [Memorystore for Redis](https://cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview) 中使用 `MemorystoreDocumentLoader` 和 `MemorystoreDocumentSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-memorystore-redis-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-memorystore-redis-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Memorystore for Redis API](https://console.cloud.google.com/flows/enableapi?apiid=redis.googleapis.com)
* [创建 Memorystore for Redis 实例](https://cloud.google.com/memorystore/docs/redis/create-instance-console)。请确保 Redis 版本不低于 5.0。

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please specify an endpoint associated with the instance and a key prefix for demo purpose.
ENDPOINT = "redis://127.0.0.1:6379"  # @param {type:"string"}
KEY_PREFIX = "doc:"  # @param {type:"string"}
```

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-memorystore-redis` 中，因此需要先安装该软件包。

```python
pip install -upgrade --quiet langchain-google-memorystore-redis
```

**仅限 Colab**：取消注释并运行下面的单元格，或使用按钮重启内核。如果使用 Gemini Enterprise Agent Platform Workbench，可通过顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### ☁ 设置 Google Cloud 项目 {#-set-your-google-cloud-project}

设置 Google Cloud 项目后，即可在此笔记本中使用 Google Cloud 资源。

如果你不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅支持文档：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 🔐 身份验证 {#-authentication}

使用登录此笔记本的 IAM 用户向 Google Cloud 进行身份验证，以访问你的 Google Cloud 项目。

* 如果在 Colab 中运行此笔记本，请运行下面的单元格后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Gemini Enterprise Agent Platform Workbench 设置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

## 基本用法 {#basic-usage}

### 保存文档 {#save-documents}

使用 `MemorystoreDocumentSaver.add_documents(<documents>)` 保存 LangChain 文档。初始化 `MemorystoreDocumentSaver` 类时，需要提供两个参数：

1. `client`：`redis.Redis` 客户端对象。
1. `key_prefix`：在 Redis 中存储文档所用键的前缀。

文档会以随机生成的键保存，每个键都带有 `key_prefix` 指定的前缀。你也可以在 `add_documents` 方法中通过 `ids` 参数指定键的后缀。

```python
import redis
from langchain_core.documents import Document
from langchain_google_memorystore_redis import MemorystoreDocumentSaver

test_docs = [
    Document(
        page_content="Apple Granny Smith 150 0.99 1",
        metadata={"fruit_id": 1},
    ),
    Document(
        page_content="Banana Cavendish 200 0.59 0",
        metadata={"fruit_id": 2},
    ),
    Document(
        page_content="Orange Navel 80 1.29 1",
        metadata={"fruit_id": 3},
    ),
]
doc_ids = [f"{i}" for i in range(len(test_docs))]

redis_client = redis.from_url(ENDPOINT)
saver = MemorystoreDocumentSaver(
    client=redis_client,
    key_prefix=KEY_PREFIX,
    content_field="page_content",
)
saver.add_documents(test_docs, ids=doc_ids)
```

### 加载文档 {#load-documents}

初始化一个加载器，读取 Memorystore for Redis 实例中键具有指定前缀的所有文档。

使用 `MemorystoreDocumentLoader.load()` 或 `MemorystoreDocumentLoader.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。初始化 `MemorystoreDocumentLoader` 类时，需要提供以下参数：

1. `client`：`redis.Redis` 客户端对象。
1. `key_prefix`：在 Redis 中存储文档所用键的前缀。

```python
import redis
from langchain_google_memorystore_redis import MemorystoreDocumentLoader

redis_client = redis.from_url(ENDPOINT)
loader = MemorystoreDocumentLoader(
    client=redis_client,
    key_prefix=KEY_PREFIX,
    content_fields=set(["page_content"]),
)
for doc in loader.lazy_load():
    print("Loaded documents:", doc)
```

### 删除文档 {#delete-documents}

使用 `MemorystoreDocumentSaver.delete()` 可删除 Memorystore for Redis 实例中具有指定前缀的所有键。如果知道键的后缀，也可以明确指定要删除的键。

```python
docs = loader.load()
print("Documents before delete:", docs)

saver.delete(ids=[0])
print("Documents after delete:", loader.load())

saver.delete()
print("Documents after delete all:", loader.load())
```

## 高级用法 {#advanced-usage}

### 自定义文档正文和元数据 {#customize-document-page-content-&-metadata}

如果初始化加载器时指定了多个正文字段，加载得到的文档的 `page_content` 将包含一个 JSON 编码的字符串，其顶层字段与 `content_fields` 中指定的字段一致。

如果指定了 `metadata_fields`，加载得到的文档的 `metadata` 字段只包含 `metadata_fields` 指定的顶层字段。如果任何元数据字段的值以 JSON 编码字符串存储，加载时会先将该值解码。

```python
loader = MemorystoreDocumentLoader(
    client=redis_client,
    key_prefix=KEY_PREFIX,
    content_fields=set(["content_field_1", "content_field_2"]),
    metadata_fields=set(["title", "author"]),
)
```
