---
title: "Dell powerscale integration"
titleZh: "Dell PowerScale 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/powerscale"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Dell PowerScale 文档加载器。"
integration:
  name: PowerScaleDocumentLoader
  pypi: powerscale-rag-connector
---

# Dell PowerScale 文档加载器集成


[Dell PowerScale](https://www.dell.com/en-us/shop/powerscale-family/sf/powerscale) 是一套企业级横向扩展存储系统，运行领先的 OneFS 文件系统，可在本地或云端部署。

此文档加载器利用 PowerScale 的能力，识别应用上次运行以来修改过的文件，只返回这些文件供处理。不必再对未修改的文件重复分块并生成嵌入，整个数据摄入流程因此更高效。

此加载器需要启用 PowerScale 的 MetadataIQ 功能。详情见我们的 [GitHub 仓库](https://github.com/dell/powerscale-rag-connector)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 本地运行 | 可序列化 | JS 支持 |
| :--- | :--- | :---: | :---: |  :---: |
| [`PowerScaleDocumentLoader`](https://github.com/dell/powerscale-rag-connector/blob/main/src/powerscale_rag_connector/PowerScaleDocumentLoader.py) | [`powerscale-rag-connector`](https://github.com/dell/powerscale-rag-connector) | ✅ | ❌ | ❌ |
| [`PowerScaleUnstructuredLoader`](https://github.com/dell/powerscale-rag-connector/blob/main/src/powerscale_rag_connector/PowerScaleUnstructuredLoader.py) | [`powerscale-rag-connector`](https://github.com/dell/powerscale-rag-connector) | ✅ | ❌ | ❌ |

### 加载器功能 {#loader-features}

| 来源 | 文档惰性加载 | 原生异步支持 |
| :---: | :---: | :---: |
| `PowerScaleDocumentLoader` | ✅ | ❌ |
| `PowerScaleUnstructuredLoader` | ✅ | ❌ |

## 配置 {#setup}

此文档加载器需要使用已启用 MetadataIQ 的 Dell PowerScale 系统。详情见我们的 [GitHub 仓库](https://github.com/dell/powerscale-rag-connector)。

### 安装 {#installation}

文档加载器位于一个外部 pip 软件包中，可用常规工具安装。

```bash
pip install -qU powerscale-rag-connector[langchain]
```

## 初始化 {#initialization}

现在可以实例化文档加载器：

### 通用文档加载器 {#generic-document-loader}

下面演示如何使用通用文档加载器从 PowerScale 增量加载文件：

```python
from powerscale_rag_connector import PowerScaleDocumentLoader

loader = PowerScaleDocumentLoader(
    es_host_url="http://elasticsearch:9200",
    es_index_name="metadataiq",
    es_api_key="your-api-key",
    folder_path="/ifs/data",
)
```

### 使用 UnstructuredLoader {#unstructuredloader}

也可使用 `PowerScaleUnstructuredLoader` 查找变更的文件，并自动处理文件、提取源文件的元素。这一步由 LangChain 的 `UnstructuredLoader` 类完成。

```python
from powerscale_rag_connector import PowerScaleUnstructuredLoader

# Or load files with the Unstructured Loader
loader = PowerScaleUnstructuredLoader(
    es_host_url="http://elasticsearch:9200",
    es_index_name="metadataiq",
    es_api_key="your-api-key",
    folder_path="/ifs/data",
    # 'basic' merges elements into larger contiguous chunks
    # Use 'by_title' for section-title boundaries,
    # or omit chunking_strategy to get one Document per element
    chunking_strategy="basic",
)
```

参数说明：

- `es_host_url`：MetadataIQ Elasticsearch 数据库的端点。
- `es_index_name`：PowerScale 写入文件系统元数据的索引名称。
- `es_api_key`：**已编码**的 Elasticsearch API 密钥。
- `folder_path`：要在 PowerScale 上查询变更的路径。

## 加载 {#load}

与 PowerScale 和 MetadataIQ 交互的代码在内部均为异步执行，加载和惰性加载方法都返回 Python 生成器。建议使用惰性加载方法。

```python
for doc in loader.load():
    print(doc)
```

```python
[Document(page_content='' metadata={'source': '/ifs/pdfs/1994-Graph.Theoretic.Obstacles.to.Perfect.Hashing.TR0257.pdf', 'snapshot': 20834, 'lin': 1099511628345, 'change_types': ['ENTRY_ADDED']}),
Document(page_content='' metadata={'source': '/ifs/pdfs/New.sendfile-FreeBSD.20.Feb.2015.pdf', 'snapshot': 20920, 'lin': 1099511628346, 'change_types': ['ENTRY_MODIFIED']}),
Document(page_content='' metadata={'source': '/ifs/pdfs/FAST-Fast.Architecture.Sensitive.Tree.Search.on.Modern.CPUs.and.GPUs-Slides.pdf', 'snapshot': 20924, 'lin': 1099511628347, 'change_types': ['ENTRY_ADDED']})]
```

### 返回对象 {#returned-object}

两个文档加载器都会记录之前返回给应用的文件。再次调用时，加载器仅返回自上次运行以来新建或修改的文件。连接器根据文件的创建时间（`btime`）区分 `ENTRY_ADDED` 和 `ENTRY_MODIFIED`：

- `ENTRY_ADDED`：文件是在上一个检查点之后创建的。
- `ENTRY_MODIFIED`：文件在上一个检查点之前就已存在，之后被修改过。

- 返回的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 的 `metadata` 字段包含修改后文件在 PowerScale 上的路径。应用可以通过该路径使用 NFS（或 S3）读取数据并进行处理，例如分块和生成嵌入。
- `source` 字段是 PowerScale 上的路径，取决于挂载方式，可能不等同于本地系统路径。OneFS 将整个存储系统表示为以 `/ifs` 为根的一棵树。
- `snapshot` 字段是与该文件关联的 PowerScale 快照 ID。
- `lin` 字段是 PowerScale 逻辑 inode 编号，即文件系统中每个文件唯一且稳定的标识符。
- `change_types` 属性说明该文件自上次以来发生了哪种变更。

RAG 应用可通过 `change_types` 的信息在文档块和向量存储中新增或更新条目。

使用 `PowerScaleUnstructuredLoader` 时，`page_content` 字段会填入 Unstructured 加载器处理得到的数据。

## 惰性加载 {#lazy-load}

与 PowerScale 和 MetadataIQ 交互的代码在内部均为异步执行，加载和惰性加载方法都返回 Python 生成器。建议使用惰性加载方法。

```python
for doc in loader.lazy_load():
    print(doc)  # do something specific with the document
```

返回值与普通加载方法一样，都是 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)，包含上文所述的全部属性。

## 更多示例 {#additional-examples}

公开的 [GitHub 示例目录](https://github.com/dell/powerscale-rag-connector/tree/main/examples)中提供了更多完整、可运行的示例和代码。

- [PowerScale LangChain 文档加载器](https://github.com/dell/powerscale-rag-connector/blob/main/examples/powerscale_langchain_doc_loader.py)：标准文档加载器的可运行示例。
- [PowerScale LangChain Unstructured 加载器](https://github.com/dell/powerscale-rag-connector/blob/main/examples/powerscale_langchain_unstructured_loader.py)：用于分块和生成嵌入的标准文档加载器示例。
- [PowerScale NVIDIA Ingest LangChain 文档加载器](https://github.com/dell/powerscale-rag-connector/blob/main/examples/powerscale_nvingest_langchain_doc_loader.py)：结合 NVIDIA NvIngest 进行分块和生成嵌入的标准文档加载器示例。

---

## API 参考 {#api-reference}

有关 PowerScale 文档加载器的全部功能与配置，请参阅 [GitHub 仓库](https://github.com/dell/powerscale-rag-connector/)。
