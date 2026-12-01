---
title: "MistralAI integrations"
titleZh: "Mistral AI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/mistralai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Mistral AI。"
---

# Mistral AI 集成

> [Mistral AI](https://docs.mistral.ai/api/) 是一个为其高性能开源模型提供托管的平台。


## 安装与配置 {#installation-and-setup}

需要有效的 [API 密钥](https://console.mistral.ai/users/api-keys/)才能访问 API。

你还需要安装 `langchain-mistralai` 软件包：

```bash pip
pip install langchain-mistralai
```

```bash uv
uv add langchain-mistralai
```

## 对话模型 {#chat-models}

### ChatMistralAI {#chatmistralai}

请参阅[使用示例](/oss/integrations/chat/mistralai)。

```python
from langchain_mistralai.chat_models import ChatMistralAI
```

## 嵌入模型 {#embedding-models}

### MistralAIEmbeddings {#mistralaiembeddings}

请参阅[使用示例](/oss/integrations/embeddings/mistralai)。

```python
from langchain_mistralai import MistralAIEmbeddings
```
