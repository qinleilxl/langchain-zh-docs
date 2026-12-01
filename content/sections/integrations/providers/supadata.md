---
title: "Supadata"
titleZh: "Supadata 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/supadata"
status: "translated"
---

# Supadata 集成

本页介绍如何在 LangChain 中使用 [Supadata](https://supadata.ai) 生态系统。通过此集成，你可以从 YouTube、TikTok 等平台加载数据。

## 安装与配置 {#installation-and-setup}

要使用 Supadata，需要安装独立的集成包。

```bash
pip install supadata-langchain
```

## 文档加载器 {#document-loader}

Supadata 集成可从多个视频平台加载内容，并转换为 LangChain 文档，支持获取转录文本和元数据。

```python
import os
from supadata_langchain import SupadataLoader

os.environ["SUPADATA_API_KEY"] = "YOUR_API_KEY"

loader = SupadataLoader()

# Fetch Transcript
docs = loader.load(
    {
        "url": "[https://www.youtube.com/watch?v=dQw4w9WgXcQ](https://www.youtube.com/watch?v=dQw4w9WgXcQ)",
        "operation": "transcript",
        "lang": "en",
        "text": True,
        "mode": "auto",
    }
)

print(docs[0].page_content)
print(docs[0].metadata)
```

### 元数据 {#metadata}

你还可以获取视频的结构化元数据。

```python
# Fetch Metadata
docs = loader.load(
    {
        "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        "operation": "metadata",
    }
)

print(docs[0].page_content)
```

## 资源 {#resources}

* **PyPI 软件包：** [`supadata-langchain`](https://pypi.org/project/supadata-langchain/)
* **GitHub 仓库：** [`supadata-ai/langchain-py`](https://github.com/supadata-ai/langchain-py)

有关详细用法示例和 API 文档，请参阅 [GitHub 官方仓库](https://github.com/supadata-ai/langchain-py)。
