---
title: "Document loader integrations"
titleZh: "文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/index"
status: "translated"
descriptionZh: "使用 LangChain Python 集成文档加载器。"
---

# 文档加载器集成

文档加载器提供一个**标准接口**，将 Slack、Notion 或 Google Drive 等不同数据源的数据读入 LangChain 的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 格式。
这样无论数据来自哪里，都能以一致的方式处理。

所有文档加载器都实现了 [`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader) 接口。


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：**文档加载器（当前页）** → [文本切分器](/oss/python/integrations/splitters) → [嵌入模型](/oss/python/integrations/embeddings) → [向量存储](/oss/python/integrations/vectorstores) → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：[沙箱](/oss/python/integrations/sandboxes) · [后端](/oss/python/integrations/backends) · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)


> [!WARNING]
>
> 社区文档加载器由用户贡献，未经验证。LangChain 不审核或背书这些集成，请自行评估使用风险。


## 接口 {#interface}

不同的文档加载器可以定义自己的参数，但共用一套 API：

* `load()`：一次性加载所有文档。
* `lazy_load()`：通过惰性迭代逐批读取文档，适用于大型数据集。

```python
from langchain_docling.loader import DoclingLoader

FILE_PATH = "https://arxiv.org/pdf/2408.09869"

loader = DoclingLoader(file_path=FILE_PATH)

# Load all documents
documents = loader.load()

# For large datasets, lazily load documents
for document in loader.lazy_load():
    print(document)
```

## 按类别 {#by-category}

### 生产力工具 {#productivity-tools}

下列文档加载器可从常见的生产力工具中加载数据。

| Document Loader | API 参考 |
|----------------|---------------|
| [AgentMail](https://github.com/agentmail-to/langchain-agentmail) | [`AgentMailLoader`](https://github.com/agentmail-to/langchain-agentmail) |
| [Google Classroom](/oss/integrations/document_loaders/google_classroom) | [`GoogleClassroomLoader`](https://pypi.org/project/langchain-google-classroom/) |

### 网页 {#webpages}

下列文档加载器可加载网页。

| Document Loader | 说明 | 包装/API |
|----------------|-------------|-------------|
| [Unstructured](/oss/integrations/document_loaders/unstructured_file) | 使用非结构化来加载和解析网页 | 包 |
| [Apify Dataset](https://docs.apify.com/integrations/langchain) | 从 Apify 数据集加载文档 | API |
| [Apify Crawl](https://docs.apify.com/integrations/langchain) | 按需浏览网站，并将每个页面加载为文档 | API |
| [Diffbot Crawl Loader](https://github.com/diffbot/langchain-diffbot) | 通过 Diffbot Crawl API 爬取网站，将各页面加载为本体结构一致的 JSON | API |
| [Diffbot Extract Loader](https://github.com/diffbot/langchain-diffbot) | 通过 Diffbot Extract API 将网页加载为本体结构一致的 JSON | API |
| [Docling](/oss/integrations/document_loaders/docling) | 使用 Docling 加载和解析网页 | 包 |
| [DomPruner](https://github.com/dong7812/dompruner-py) | DOM AST修剪:以紧凑的方式加载网页Markdown,减少97%以上的代币，无API键 | 包 |
| [Firecrawl](https://docs.firecrawl.dev) | 通过刮擦/爬行/地图/提取/搜索将网站变成干净的LLM就绪数据 | API |
| [Hyperbrowser](https://docs.hyperbrowser.ai) | 用于运行和缩放无头浏览器的平台，可用于抓取/抓取任何网站 | API |
| [OpeddFeedLoader](https://opedd.com/for-ai-agents) | 将许可的 Opedd 内容目录加载为具有许可来源的文档 | API |
| [ProxyHatLoader](https://docs.proxyhat.com) | 通过 ProxyHat 住宅代理加载网页作为文档 | API |
| [AgentQL](https://docs.agentql.com/) | 使用AgentQL查询或自然语言提示从任何网页进行Web交互和结构化数据提取 | API |
| [CRW](https://fastcrw.com) | 通过本地二进制或fastcrw.com云开源Firecrawl兼容Web刮板 | 包 |
| [Plasmate](https://docs.plasmate.app/integration-langchain) | 带有 Mark (SOM) 结构化 UI 提取的代理原生无头浏览器 | 包 |
| [Spidra](https://docs.spidra.io) | 具有真实浏览器、CAPTCHA解决和结构化数据提取的AI支持Web刮刀 | API |


> [!NOTE]
>
> `PyPDFLoader`、`PyMuPDFLoader`、`PDFMinerLoader` 和 `PDFPlumberLoader` 仍随不再维护的 [`langchain-community`](https://pypi.org/project/langchain-community/) 分发，但请停止使用这些类。新项目请选用上面的合作伙伴包。详见 [LangChain Community 停止维护公告](https://github.com/langchain-ai/langchain-community/issues/674)。


### PDF 文件 {#pdfs}

这里列出用于 PDF 文件的合作伙伴和社区加载器。先列出有官方托管指南的合作伙伴实现，随后列出 [`langchain-community`](https://pypi.org/project/langchain-community/) 和其他社区包中的经典加载器。要查看按下载量排序的完整目录，请参阅[全部文档加载器](#all-document-loaders)。

| Document Loader | 说明 | 包装/API |
|----------------|-------------|-------------|
| [Unstructured](/oss/integrations/document_loaders/unstructured_file) | 使用Unstructured的开源库加载PDF | 包 |
| [Upstage Document Parse Loader](/oss/integrations/document_loaders/upstage) | 使用 UpstageDocumentParseLoader 加载 PDF 文件 | 包 |
| [Docling](/oss/integrations/document_loaders/docling) | 使用Docling加载PDF文件 | 包 |
| `PyPDFLoader` | 加载 PDF 文件与 `pypdf` (`langchain-community`) | Community |
| `PyMuPDFLoader` | 加载 PDF 文件与 PyMuPDF (`langchain-community`) | Community |
| `PDFMinerLoader` | 使用PDFMiner加载 PDF 文件 (`langchain-community`) | Community |
| `PDFPlumberLoader` | 加载 PDF 文件与pdfplumber (`langchain-community`) | Community |
| [MinerU](https://mineru.net) | 使用 MinerU 加载 PDF 和其他文档 | 包 |
| [UnDatasIO](https://undatas.io) | 使用 UnDatasIO 加载 PDF 文件 | 包 |
| [OpenDataLoader PDF](https://github.com/opendataloader-project/langchain-opendataloader-pdf) | 使用 OpenDataLoader 加载 PDF 文件 PDF | 包 |
| [CVFileLoader](https://cvfile.org) | 加载 .cv PDF/A-3u 文件，嵌入 Markdown, HTML 和 JSON 恢复有效载荷 | 包 |
| [pdfmuse](https://github.com/casperkwok/pdfmuse) | 确定地加载 PDF 和 DOCX 文件，具有精确的坐标、表格和 per-block 节元数据，用于 RAG | 包 |
| [oxidize-pdf](https://github.com/bzsanti/oxidize-pdf-integrations/tree/main/langchain) | 使用 Rust 引擎加载 element-disjoint RAG 分块加载 PDF 文件 | 包 |
| [pdf-inspector](https://github.com/undacmic/langchain-pdf-inspector) | 使用 pdf-inspector 加载 PDF 文件 | 包 |

### 云供应商 {#cloud-providers}

下列文档加载器可从常用的云供应商加载文档。

| Document Loader | 说明 | 合作伙伴套餐 | API reference / Source |
|----------------|-------------|----------------|------------------------|
| [Azure 布料存储](/oss/integrations/document_loaders/azure_blob_storage) | 从 Azure Blob 存储容器或单个 Blob 加载文档 | ✅ | [`langchain-ai/langchain-azure`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-storage) |
| [Google Cloud 存储目录](/oss/integrations/document_loaders/google_cloud_storage_directory) | 从 GCS 桶中加载文档 | ✅ | [`GCSDirectoryLoader`](https://reference.langchain.com/python/langchain-google-community/gcs_directory/GCSDirectoryLoader) |
| [Google Cloud 存储文件](/oss/integrations/document_loaders/google_cloud_storage_file) | 从 GCS 文件对象加载文档 | ✅ | [`GCSFileLoader`](https://reference.langchain.com/python/langchain-google-community/gcs_file/GCSFileLoader) |
| [Google Drive](/oss/integrations/document_loaders/google_drive) | 从 Google Drive 加载文档 (Google 仅文档) | ✅ | [`GoogleDriveLoader`](https://reference.langchain.com/python/langchain-google-community/drive/GoogleDriveLoader) |

### 常见文件类型 {#common-file-types}

下列文档加载器可加载常见格式的数据。

| Document Loader | 数据类型 |
|----------------|-----------|
| [`Unstructured`](/oss/integrations/document_loaders/unstructured_file) | 许多文件类型(参见 https://docs.unstructured.io/platform/supported-file-types) |
| [`HwpHwpxLoader`](https://github.com/jaypakdevkr/HWP-Loader) | HWP/HWPX files |
| [`DoclingLoader`](/oss/integrations/document_loaders/docling) | 各种文件类型(见https://docling-project.github.io/docling/) |
| [`PolarisAIDataInsightLoader`](https://datainsight.polarisoffice.com/playground) | 各种文件类型(见https://datainsight.polarisoffice.com/documentation?docType=doc_extract) |


> [!NOTE]
>
> 旧教程常从 `langchain_community` 导入 `TextLoader` 和 `JSONLoader`。这两个类仍随不再维护的 [`langchain-community`](https://pypi.org/project/langchain-community/) 分发，但请停止使用。新项目请选用上面的合作伙伴包。详见 [LangChain Community 停止维护公告](https://github.com/langchain-ai/langchain-community/issues/674)。


## 全部文档加载器 {#all-document-loaders}


| 集成 | 下载次数 |
| :--- | :--- |
| [`Google bigquery`](/oss/integrations/document_loaders/google_bigquery) | <span data-sort-value="11000000"><a href="https://pypi.org/project/langchain-google-community/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-community/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud storage directory`](/oss/integrations/document_loaders/google_cloud_storage_directory) | <span data-sort-value="11000000"><a href="https://pypi.org/project/langchain-google-community/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-community/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud storage file`](/oss/integrations/document_loaders/google_cloud_storage_file) | <span data-sort-value="11000000"><a href="https://pypi.org/project/langchain-google-community/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-community/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google drive`](/oss/integrations/document_loaders/google_drive) | <span data-sort-value="11000000"><a href="https://pypi.org/project/langchain-google-community/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-community/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google speech-to-text audio transcripts`](/oss/integrations/document_loaders/google_speech_to_text) | <span data-sort-value="11000000"><a href="https://pypi.org/project/langchain-google-community/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-community/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Oracle AI vector search document processing`](/oss/integrations/document_loaders/oracleai) | <span data-sort-value="195000"><a href="https://pypi.org/project/langchain-oracledb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oracledb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Oracle autonomous database`](/oss/integrations/document_loaders/oracleadb_loader) | <span data-sort-value="195000"><a href="https://pypi.org/project/langchain-oracledb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oracledb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`UnstructuredLoader`](/oss/integrations/document_loaders/unstructured_file) | <span data-sort-value="188000"><a href="https://pypi.org/project/langchain-unstructured/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-unstructured/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AstraDB`](/oss/integrations/document_loaders/astradb) | <span data-sort-value="167000"><a href="https://pypi.org/project/langchain-astradb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-astradb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Docling`](/oss/integrations/document_loaders/docling) | <span data-sort-value="68000"><a href="https://pypi.org/project/langchain-docling/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-docling/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google alloydb for postgresql`](/oss/integrations/document_loaders/google_alloydb) | <span data-sort-value="52000"><a href="https://pypi.org/project/langchain-google-alloydb-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-alloydb-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PyMuPDF4LLMLoader`](https://github.com/pymupdf/langchain-pymupdf4llm) | <span data-sort-value="41000"><a href="https://pypi.org/project/langchain-pymupdf4llm/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pymupdf4llm/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ApifyCrawlLoader`](https://docs.apify.com/integrations/langchain) | <span data-sort-value="31000"><a href="https://pypi.org/project/langchain-apify/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-apify/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ApifyDatasetLoader`](https://docs.apify.com/integrations/langchain) | <span data-sort-value="31000"><a href="https://pypi.org/project/langchain-apify/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-apify/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Upstage`](/oss/integrations/document_loaders/upstage) | <span data-sort-value="29000"><a href="https://pypi.org/project/langchain-upstage/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-upstage/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud SQL for postgresql`](https://docs.cloud.google.com/sql/docs/postgres) | <span data-sort-value="26000"><a href="https://pypi.org/project/langchain-google-cloud-sql-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-cloud-sql-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google firestore (native mode)`](/oss/integrations/document_loaders/google_firestore) | <span data-sort-value="22000"><a href="https://pypi.org/project/langchain-google-firestore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-firestore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google spanner`](/oss/integrations/document_loaders/google_spanner) | <span data-sort-value="8000"><a href="https://pypi.org/project/langchain-google-spanner/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-spanner/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DoclingLoader`](https://github.com/docling-project/docling.rs/blob/master/crates/docling-py/README.md#langchain) | <span data-sort-value="7000"><a href="https://pypi.org/project/langchain-docling-rs/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-docling-rs/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Azure blob storage loader`](/oss/integrations/document_loaders/azure_blob_storage) | <span data-sort-value="5000"><a href="https://pypi.org/project/langchain-azure-storage/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-azure-storage/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FlatmarkLoader`](https://github.com/flatmark-dev/flatmark-integrations/blob/main/langchain/README.md) | <span data-sort-value="5000"><a href="https://pypi.org/project/langchain-flatmark/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-flatmark/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FirecrawlLoader`](https://docs.firecrawl.dev) | <span data-sort-value="3000"><a href="https://pypi.org/project/langchain-firecrawl/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-firecrawl/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenDataLoader PDF`](https://github.com/opendataloader-project/langchain-opendataloader-pdf) | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-opendataloader-pdf/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opendataloader-pdf/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AnakinLoader`](https://anakin.io/docs/documentation) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-anakin/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-anakin/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Docugami`](/oss/integrations/document_loaders/docugami) | <span data-sort-value="1000"><a href="https://pypi.org/project/docugami-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/docugami-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HwpHwpxLoader`](https://github.com/jaypakdevkr/HWP-Loader) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-hwp-hwpx-loader/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-hwp-hwpx-loader/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PDFParser`](https://dev.writer.com/api-reference/tool-api/pdf-parser#parse-pdf) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-writer/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-writer/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SingleStoreLoader`](https://github.com/singlestore-labs/langchain-singlestore/) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-singlestore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-singlestore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`YoutubeLoaderDL`](https://github.com/aqib0770/langchain-yt-dlp) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-yt-dlp/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-yt-dlp/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SuperPDFLoader`](https://superpdf.ai/docs/python/langchain-llamaindex#langchain) | <span data-sort-value="908"><a href="https://pypi.org/project/langchain-superpdf/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-superpdf/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MeshArcLoader`](https://mesharc.dev/docs/langchain) | <span data-sort-value="859"><a href="https://pypi.org/project/langchain-mesharc/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mesharc/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HyperbrowserLoader`](https://www.hyperbrowser.ai/docs/home) | <span data-sort-value="841"><a href="https://pypi.org/project/langchain-hyperbrowser/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-hyperbrowser/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FastOCRLoader`](https://github.com/fastocr-org/langchain-fastocr#readme) | <span data-sort-value="758"><a href="https://pypi.org/project/langchain-fastocr/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-fastocr/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ReplyLayerLoader`](https://replylayer.ai/docs/guides/langchain) | <span data-sort-value="694"><a href="https://pypi.org/project/langchain-replylayer/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-replylayer/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HydrafetchLoader`](https://docs.hydrafetch.com) | <span data-sort-value="645"><a href="https://pypi.org/project/langchain-hydrafetch/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-hydrafetch/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SecureLangChainLoader`](https://github.com/arsbr/Veritensor) | <span data-sort-value="634"><a href="https://pypi.org/project/veritensor/" target="_blank"><img src="https://static.pepy.tech/badge/veritensor/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SpidraLoader`](https://docs.spidra.io) | <span data-sort-value="633"><a href="https://pypi.org/project/langchain-spidra/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-spidra/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PdfInspectorLoader`](https://github.com/undacmic/langchain-pdf-inspector) | <span data-sort-value="627"><a href="https://pypi.org/project/langchain-pdf-inspector/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pdf-inspector/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`WebCrawlerAPILoader`](https://webcrawlerapi.com/docs/sdk/langchain) | <span data-sort-value="624"><a href="https://pypi.org/project/webcrawlerapi-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/webcrawlerapi-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CrwLoader`](https://fastcrw.com) | <span data-sort-value="610"><a href="https://pypi.org/project/langchain-crw/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-crw/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google bigtable`](/oss/integrations/document_loaders/google_bigtable) | <span data-sort-value="555"><a href="https://pypi.org/project/langchain-google-bigtable/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-bigtable/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Outline`](https://github.com/10Pines/langchain-outline) | <span data-sort-value="534"><a href="https://pypi.org/project/langchain-outline/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-outline/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MinerULoader`](https://mineru.net) | <span data-sort-value="533"><a href="https://pypi.org/project/langchain-mineru/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mineru/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DiffbotCrawlLoader`](https://github.com/diffbot/langchain-diffbot) | <span data-sort-value="526"><a href="https://pypi.org/project/langchain-diffbot/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-diffbot/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DiffbotExtractLoader`](https://github.com/diffbot/langchain-diffbot) | <span data-sort-value="526"><a href="https://pypi.org/project/langchain-diffbot/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-diffbot/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DomPrunerLoader`](https://github.com/dong7812/dompruner-py) | <span data-sort-value="501"><a href="https://pypi.org/project/dompruner/" target="_blank"><img src="https://static.pepy.tech/badge/dompruner/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PolarisAIDataInsightLoader`](https://datainsight.polarisoffice.com/playground) | <span data-sort-value="486"><a href="https://pypi.org/project/langchain-polaris-ai-datainsight/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-polaris-ai-datainsight/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ProxmintLoader`](https://proxmint.com/docs/langchain) | <span data-sort-value="468"><a href="https://pypi.org/project/langchain-proxmint/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-proxmint/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google memorystore for Redis`](/oss/integrations/document_loaders/google_memorystore_redis) | <span data-sort-value="467"><a href="https://pypi.org/project/langchain-google-memorystore-redis/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-memorystore-redis/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpeddFeedLoader`](https://opedd.com/for-ai-agents) | <span data-sort-value="459"><a href="https://pypi.org/project/langchain-opedd/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opedd/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`langchain_box`](https://developer.box.com/) | <span data-sort-value="455"><a href="https://pypi.org/project/langchain-box/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-box/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AnyToMarkdownLoader`](https://pypi.org/project/langchain-anytomarkdown/) | <span data-sort-value="410"><a href="https://pypi.org/project/langchain-anytomarkdown/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-anytomarkdown/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Web2MDLoader`](https://github.com/kanavsingla28/web2md-clients/tree/main/python#readme) | <span data-sort-value="410"><a href="https://pypi.org/project/web2md-client/" target="_blank"><img src="https://static.pepy.tech/badge/web2md-client/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PaddleOCR-VL`](https://www.paddleocr.com) | <span data-sort-value="408"><a href="https://pypi.org/project/langchain-paddleocr/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-paddleocr/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AlfrescoLoader`](https://github.com/OpenDMA/langchain-opendma/blob/main/docs/Loader.md#alfrescoloader) | <span data-sort-value="397"><a href="https://pypi.org/project/langchain-opendma/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opendma/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenDMALoader`](https://github.com/OpenDMA/langchain-opendma/blob/main/docs/Loader.md) | <span data-sort-value="397"><a href="https://pypi.org/project/langchain-opendma/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opendma/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CommentScraperLoader`](https://comment-scraper.com/langchain) | <span data-sort-value="381"><a href="https://pypi.org/project/langchain-comment-scraper/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-comment-scraper/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google Classroom`](/oss/integrations/document_loaders/google_classroom) | <span data-sort-value="372"><a href="https://pypi.org/project/langchain-google-classroom/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-classroom/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud SQL for mysql`](/oss/integrations/document_loaders/google_cloud_sql_mysql) | <span data-sort-value="347"><a href="https://pypi.org/project/langchain-google-cloud-sql-mysql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-cloud-sql-mysql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Kinetica document loader`](https://github.com/kineticadb/langchain-kinetica) | <span data-sort-value="347"><a href="https://pypi.org/project/langchain-kinetica/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-kinetica/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google firestore in datastore mode`](/oss/integrations/document_loaders/google_datastore) | <span data-sort-value="338"><a href="https://pypi.org/project/langchain-google-datastore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-datastore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AgentQLLoader`](https://docs.agentql.com/home) | <span data-sort-value="337"><a href="https://pypi.org/project/langchain-agentql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-agentql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CVFileLoader`](https://cvfile.org) | <span data-sort-value="327"><a href="https://pypi.org/project/langchain-cvfile/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cvfile/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ProxyHatLoader`](https://docs.proxyhat.com) | <span data-sort-value="315"><a href="https://pypi.org/project/langchain-proxyhat/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-proxyhat/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AirbyteLoader`](https://docs.airbyte.com/integrations/) | <span data-sort-value="314"><a href="https://pypi.org/project/langchain-airbyte/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-airbyte/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CapslaneLoader`](https://capslane.com/integrations/langchain) | <span data-sort-value="311"><a href="https://pypi.org/project/capslane/" target="_blank"><img src="https://static.pepy.tech/badge/capslane/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PdfmuseLoader`](https://github.com/casperkwok/pdfmuse) | <span data-sort-value="305"><a href="https://pypi.org/project/langchain-pdfmuse/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pdfmuse/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`LyrenthLoader`](https://lyrenth.com/docs/integrations) | <span data-sort-value="303"><a href="https://pypi.org/project/langchain-lyrenth/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-lyrenth/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PlasmateSOMLLoader`](https://docs.plasmate.app/integration-langchain) | <span data-sort-value="296"><a href="https://pypi.org/project/langchain-plasmate/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-plasmate/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Undatasio`](https://undatas.io) | <span data-sort-value="294"><a href="https://pypi.org/project/langchain-undatasio/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-undatasio/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`EnconvertLoader`](https://github.com/enconvert/langchain-enconvert) | <span data-sort-value="293"><a href="https://pypi.org/project/langchain-enconvert/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-enconvert/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Soniox`](https://soniox.com/docs/stt/concepts/supported-languages) | <span data-sort-value="289"><a href="https://pypi.org/project/langchain-soniox/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-soniox/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AgentMail`](https://github.com/agentmail-to/langchain-agentmail) | <span data-sort-value="287"><a href="https://pypi.org/project/langchain-agentmail/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-agentmail/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`QuanticDataLoader`](https://quanticdata.io/docs/) | <span data-sort-value="269"><a href="https://pypi.org/project/langchain-quanticdata/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-quanticdata/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google cloud SQL for SQL server`](/oss/integrations/document_loaders/google_cloud_sql_mssql) | <span data-sort-value="266"><a href="https://pypi.org/project/langchain-google-cloud-sql-mssql/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-cloud-sql-mssql/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OxidizePdfLoader`](https://github.com/bzsanti/oxidize-pdf-integrations/tree/main/langchain) | <span data-sort-value="265"><a href="https://pypi.org/project/langchain-oxidize-pdf/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oxidize-pdf/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`XNSBlobLoader`](https://docs.xns.tech) | <span data-sort-value="255"><a href="https://pypi.org/project/langchain-xns/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-xns/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`XNSLoader`](https://docs.xns.tech) | <span data-sort-value="255"><a href="https://pypi.org/project/langchain-xns/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-xns/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Google el carro for Oracle workloads`](https://github.com/googleapis/langchain-google-el-carro-python/) | <span data-sort-value="244"><a href="https://pypi.org/project/langchain-google-el-carro/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-el-carro/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PowerScaleDocumentLoader`](/oss/integrations/document_loaders/powerscale) | <span data-sort-value="169"><a href="https://pypi.org/project/powerscale-rag-connector/" target="_blank"><img src="https://static.pepy.tech/badge/powerscale-rag-connector/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SectionAnythingLoader`](https://github.com/Omniwot/section-anything/tree/main/packages/langchain-section-anything) | <span data-sort-value="112"><a href="https://pypi.org/project/langchain-section-anything/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-section-anything/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AgentReaderLoader`](https://github.com/agentreader-xyz/agentreader-python/tree/main/langchain-agentreader) | <span data-sort-value="-1">N/A</span> |
| [`LangSmithLoader`](/oss/integrations/document_loaders/langsmith) | <span data-sort-value="-1">N/A</span> |
| [`TranscriptFetchLoader`](https://transcriptfetch.com/docs/langchain) | <span data-sort-value="-1">N/A</span> |
