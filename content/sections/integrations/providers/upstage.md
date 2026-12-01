---
title: "Upstage integrations"
titleZh: "Upstage 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/upstage"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Upstage。"
---

# Upstage 集成

> [Upstage](https://upstage.ai) 是一家领先的人工智能（AI）公司，专注于提供表现超越人类水平的大语言模型组件。
>
> **Solar Pro** 是为单 GPU 部署优化的企业级大语言模型，擅长遵循指令与处理 HTML、Markdown 等结构化格式。它支持英语、韩语和日语，多语言表现出色，在金融、医疗和法律领域具备专业知识。

> 除 Solar 外，Upstage 还提供用于实际 RAG（检索增强生成）场景的功能，例如**文档解析**和**有据性检查**。

### Upstage 的 LangChain 集成 {#upstage-langchain-integrations}

| API | 说明 | 导入 | 使用示例 |
| --- | --- | --- | --- |
| 对话 | 用 Solar Chat 构建助手 | `from langchain_upstage import ChatUpstage` | [查看](/oss/integrations/chat/upstage) |
| 文本嵌入 | 将字符串嵌入为向量 | `from langchain_upstage import UpstageEmbeddings` | [查看](/oss/integrations/embeddings/upstage) |
| 有据性检查 | 检查助手回答是否有依据 | `from langchain_upstage import UpstageGroundednessCheck` | [查看](/oss/integrations/tools/upstage_groundedness_check) |
| 文档解析 | 序列化含表格和图形的文档 | `from langchain_upstage import UpstageDocumentParseLoader` | [查看](/oss/integrations/document_loaders/upstage) |

有关模型和功能的详情，请参阅[文档](https://console.upstage.ai/docs/getting-started/overview)。

## 安装与配置 {#installation-and-setup}

安装 `langchain-upstage` 软件包：

```bash
pip install -qU langchain-core langchain-upstage
```

获取 [API 密钥](https://console.upstage.ai)，并设置环境变量 `UPSTAGE_API_KEY`。

```python
import os

os.environ["UPSTAGE_API_KEY"] = "YOUR_API_KEY"
```

## 对话模型 {#chat-models}

### Solar 大语言模型 {#solar-llm}

请参阅[使用示例](/oss/integrations/chat/upstage)。

```python
from langchain_upstage import ChatUpstage

chat = ChatUpstage()
response = chat.invoke("Hello, how are you?")
print(response)
```

## 嵌入模型 {#embedding-models}

请参阅[使用示例](/oss/integrations/embeddings/upstage)。

```python
from langchain_upstage import UpstageEmbeddings

embeddings = UpstageEmbeddings(model="solar-embedding-1-large")
doc_result = embeddings.embed_documents(
    ["Sung is a professor.", "This is another document"]
)
print(doc_result)

query_result = embeddings.embed_query("What does Sung do?")
print(query_result)
```

## 文档加载器 {#document-loader}

### 文档解析 {#document-parse}

请参阅[使用示例](/oss/integrations/document_loaders/upstage)。

```python
from langchain_upstage import UpstageDocumentParseLoader

file_path = "/PATH/TO/YOUR/FILE.pdf"
layzer = UpstageDocumentParseLoader(file_path, split="page")

# For improved memory efficiency, consider using the lazy_load method to load documents page by page.
docs = layzer.load()  # or layzer.lazy_load()

for doc in docs[:3]:
    print(doc)
```

## 工具 {#tools}

### 有据性检查 {#groundedness-check}

请参阅[使用示例](/oss/integrations/tools/upstage_groundedness_check)。

```python
from langchain_upstage import UpstageGroundednessCheck

groundedness_check = UpstageGroundednessCheck()

request_input = {
    "context": "Mauna Kea is an inactive volcano on the island of Hawaii. Its peak is 4,207.3 m above sea level, making it the highest point in Hawaii and second-highest peak of an island on Earth.",
    "answer": "Mauna Kea is 5,207.3 meters tall.",
}
response = groundedness_check.invoke(request_input)
print(response)
```
