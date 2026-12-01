---
title: "Azure blob storage loader integration"
titleZh: "Azure Blob Storage 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/azure_blob_storage"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Azure Blob Storage 文档加载器。"
integration:
  name: Azure blob storage loader
  pypi: langchain-azure-storage
---

# Azure Blob Storage 文档加载器集成



> [Azure Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction) 是 Microsoft 的云对象存储方案，针对海量非结构化数据进行了优化。非结构化数据不遵循特定数据模型或定义，例如文本或二进制数据。

`Azure Blob Storage` 可用于：

- 直接向浏览器提供图像或文档。
- 存储可供分布式访问的文件。
- 流式传输视频和音频。
- 写入日志文件。
- 存储用于备份和还原、灾难恢复和归档的数据。
- 存储供本地部署或 Azure 托管的服务分析的数据。

本笔记本介绍如何从 `Azure Blob Storage` 容器加载文档对象。加载器的详细说明见 [Azure Blob Storage 加载器 API 参考](https://reference.langchain.com/python/langchain-azure-storage/document_loaders/AzureBlobStorageLoader)。

> [!NOTE]
>
> 建议使用这个新加载器，替代 `langchain_community` 中的旧版 [`AzureBlobStorageFileLoader`](https://reference.langchain.com/python/langchain-azure-storage/document_loaders/AzureBlobStorageLoader) 和 [`AzureBlobStorageContainerLoader`](https://reference.langchain.com/python/langchain-azure-storage/document_loaders/AzureBlobStorageLoader)。迁移到新加载器的详细步骤见[迁移指南](https://github.com/langchain-ai/langchain-azure/blob/main/libs/azure-storage/README.md#migrating-from-langchain-community-azure-storage-document-loaders)。



## 配置 {#setup}

    ```bash pip
    pip install -qU langchain-azure-storage
    ```

    ```bash uv
    uv add langchain-azure-storage
    ```

```python
from langchain_azure_storage.document_loaders import AzureBlobStorageLoader
```

## 从容器加载 {#load-from-container}

`AzureBlobStorageLoader` 会从 Azure Blob Storage 中指定的容器加载所有 Blob，需要提供[账户 URL 和容器名称](https://learn.microsoft.com/en-us/rest/api/storageservices/Naming-and-Referencing-Containers--Blobs--and-Metadata#resource-uri-syntax)。加载器返回 [`Document`](https://reference.langchain.com/python/langchain-core/documents) 对象，其中包含 Blob 内容（默认按 UTF-8 解码）和包含 Blob URL 等信息的元数据，如下所示。

无需显式配置凭据；加载器会使用 [`DefaultAzureCredential`](https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/credential-chains?tabs=dac#defaultazurecredential-overview)，按当前环境自动获取 [Microsoft Entra ID 令牌](https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory)。

```python
loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
)

for doc in loader.load():
    print(doc)
```

```python
page_content='Lorem ipsum dolor sit amet.' metadata={'source': 'https://<storage-account-name>.blob.core.windows.net/<container-name>/<blob-name>'}
```

还可以指定前缀，只返回名称以该前缀开头的 Blob。

```python
loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    prefix="<prefix>",
)
```

## 按 Blob 名称从容器加载 {#load-from-container-by-blob-name}

可以传入 Blob 名称列表，仅从指定的 Blob 加载文档，无需调用 API 列出容器中的 Blob。

```python
loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    blob_names=["blob-1", "blob-2", "blob-3"],
)
```

## 覆盖默认凭据 {#override-default-credentials}

文档加载器默认使用 [`DefaultAzureCredential`](https://learn.microsoft.com/en-us/azure/developer/python/sdk/authentication/credential-chains?tabs=dac#defaultazurecredential-overview)。以下示例演示如何覆盖默认凭据：

```python
from azure.core.credentials import AzureSasCredential
from azure.identity import ManagedIdentityCredential
from langchain_azure_storage.document_loaders import AzureBlobStorageLoader

# Override with SAS token
loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    credential=AzureSasCredential("<sas-token>")
)

# Override with more specific token credential than the entire
# default credential chain (e.g., system-assigned managed identity)
loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    credential=ManagedIdentityCredential()
)
```

## 自定义 Blob 内容解析 {#customize-blob-content-parsing}

目前，无论文件类型如何，加载器默认以 UTF-8 解码每个 Blob，并将其内容放入单个 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象中返回。若文件类型需要专门解析（例如 PDF、CSV 等），或需要控制文档的内容格式，可通过参数 `loader_factory` 指定现有文档加载器（例如 PyPDFLoader、CSVLoader 等）或自定义加载器。

加载器会先将 Blob 内容下载到临时文件，再以该文件路径调用 `loader_factory`。指定的文档加载器会加载并解析文件，然后返回一个或多个 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象。

下面演示如何用 [PyPDFLoader](https://reference.langchain.com/python/langchain-classic/document_loaders) 替换默认加载器，将 Blob 解析为 PDF：

> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_azure_storage.document_loaders import AzureBlobStorageLoader
from langchain_community.document_loaders import PyPDFLoader  # This example requires installing `langchain-community` and `pypdf`

loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    blob_names="<pdf-file.pdf>",
    loader_factory=PyPDFLoader,
)

for doc in loader.lazy_load():
    print(doc.page_content)  # Prints content of each page as a separate document
```

如需提供其他配置，可以定义一个返回已实例化文档加载器的可调用对象，如下所示：

```python
from langchain_azure_storage.document_loaders import AzureBlobStorageLoader
from langchain_community.document_loaders import PyPDFLoader  # This example requires installing `langchain-community` and `pypdf`

def loader_factory(file_path: str) -> PyPDFLoader:
    return PyPDFLoader(
        file_path,
        mode="single",  # To return the PDF as a single document instead of extracting documents by page
    )

loader = AzureBlobStorageLoader(
    "https://<storage-account-name>.blob.core.windows.net",
    "<container-name>",
    blob_names="<pdf-file.pdf>",
    loader_factory=loader_factory,
)

for doc in loader.lazy_load():
    print(doc.page_content)
```
