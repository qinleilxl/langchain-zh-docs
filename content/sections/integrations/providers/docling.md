---
title: "Docling integrations"
titleZh: "Docling 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/docling"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Docling。"
---

# Docling 集成

> [Docling](https://github.com/docling-project/docling) 可将 PDF、DOCX、PPTX、HTML 等格式解析为统一的结构化表示，保留文档布局、表格等丰富信息，便于在 RAG 等生成式 AI 工作流中使用。
>
> 此集成通过 `DoclingLoader` 文档加载器提供 Docling 的功能。

## 安装与配置 {#installation-and-setup}

使用包管理器（例如 pip）安装 `langchain-docling` 即可：

```bash pip
pip install langchain-docling
```

```bash uv
uv add langchain-docling
```

## 文档加载器 {#document-loader}

`langchain-docling` 中的 `DoclingLoader` 类将 Docling 集成到
LangChain 中，你可以：
- 在大语言模型应用中快速、轻松地使用多种文档类型；
- 利用 Docling 保留的丰富文档结构，让应用以原始文档内容为依据。

基本用法如下：

```python
from langchain_docling import DoclingLoader

FILE_PATH = ["https://arxiv.org/pdf/2408.09869"]  # Docling Technical Report

loader = DoclingLoader(file_path=FILE_PATH)

docs = loader.load()
```

有关端到端用法，
请参阅[此示例](/oss/integrations/document_loaders/docling)。

## 其他资源 {#additional-resources}

- [LangChain Docling 集成的 GitHub 仓库](https://github.com/docling-project/docling-langchain)
- [LangChain Docling 集成的 PyPI 软件包](https://pypi.org/project/langchain-docling/)
- [Docling GitHub 仓库](https://github.com/docling-project/docling)
- [Docling 文档](https://docling-project.github.io/docling/)
