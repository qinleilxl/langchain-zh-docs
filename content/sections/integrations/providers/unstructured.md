---
title: "Unstructured integrations"
titleZh: "Unstructured 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/unstructured"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Unstructured。"
---

# Unstructured 集成

> `unstructured` 软件包由
[Unstructured.IO](https://www.unstructured.io/) 提供，可从 PDF 和 Word 文档等原始文档中
提取清理后的文本。
本页介绍如何在 LangChain 中使用 [`unstructured`](https://github.com/Unstructured-IO/unstructured)
生态系统。

## 安装与配置 {#installation-and-setup}

如果使用在本地运行的加载器，请按以下步骤让 `unstructured` 及其依赖项
正常运行。

- 为尽量减少安装体积，同时使用开源软件包未提供的功能，
  请执行 `pip install unstructured-client` 安装 Python SDK，再用
  `pip install langchain-unstructured` 安装 `UnstructuredLoader`，
  以通过 Unstructured API 在远程进行文档分区。此加载器由
  LangChain 合作伙伴仓库维护，不在 `langchain-community` 仓库中。需要提供
  `api_key`，可从 [Unstructured 平台](https://platform.unstructured.io/)获取（见[定价](https://unstructured.io/pricing)）。
    - Unstructured 的 SDK 文档见：
      [API 参考概览](https://docs.unstructured.io/api-reference/overview)。

- 如需全程本地运行，执行 `pip install unstructured` 安装开源 Python 包，
  同时执行 `pip install langchain-community`，并使用上文所述的同一个 `UnstructuredLoader`。
    - 可使用可选依赖项安装特定文档格式的依赖，例如 `pip install "unstructured[docx]"`。有关详情，请参阅[完整安装文档](https://docs.unstructured.io/open-source/installation/full-installation)。
    - 要安装所有文档类型所需的依赖，执行 `pip install "unstructured[all-docs]"`。
- 如果系统尚未安装下面的系统依赖，请先安装，例如 macOS 上可用 `brew install`。
  具体需要哪些依赖取决于要解析的文档类型，无需全部安装。
    - `libmagic-dev`（检测文件类型）
    - `poppler-utils`（图像和 PDF）
    - `tesseract-ocr`（图像和 PDF）
    - `qpdf`（PDF 文件）
    - `libreoffice`（MS Office 文档）
    - `pandoc`（EPUB 文件）
- 在本地运行时，Unstructured 还建议按照
  [此指南](https://docs.unstructured.io/open-source/installation/docker-installation)使用 Docker，
  以确保正确安装所有系统依赖。

调用 Unstructured API 时需要提供 API 密钥。
可以[申请 API 密钥](https://unstructured.io/api-key-hosted)并开始使用。
有关如何发起 API 调用，请参阅 [Unstructured API README](https://github.com/Unstructured-IO/unstructured-api)。
欢迎在 [Slack 社区](https://join.slack.com/t/unstructuredw-kbe4326/shared_invite/zt-1x7cgo0pg-PTptXWylzPQF9xZolzCnwQ)分享使用体验和反馈。
后续还将持续改进解析质量与性能，敬请关注。
如果希望自行托管 Unstructured API 或在本地运行，请参阅 [Docker 自托管说明](https://github.com/Unstructured-IO/unstructured-api#dizzy-instructions-for-using-the-docker-image)。

## 数据加载器 {#data-loaders}

`Unstructured` 主要用于数据加载器。

### UnstructuredLoader {#unstructuredloader}

请参阅[使用示例](/oss/integrations/document_loaders/unstructured_file)，了解如何用此加载器
在本地进行文档分区，或通过无服务器的 Unstructured API 在远程进行分区。

```python
from langchain_unstructured import UnstructuredLoader
```
