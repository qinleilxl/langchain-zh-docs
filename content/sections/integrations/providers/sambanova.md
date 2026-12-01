---
title: "Sambanova integrations"
titleZh: "SambaNova 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/sambanova"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 SambaNova。"
---

# SambaNova 集成

客户使用 [SambaNova](https://sambanova.ai/) 快速部署先进 AI 能力，提升竞争力。SambaNova 专为企业级部署打造的 AI 平台，为下一代 AI 计算提供技术基础，也为基础模型提供运行支持，帮助企业从数据中发掘价值。

SambaNova RDU 专为 AI 设计，采用新的数据流架构。该架构消除了 GPU 工作方式所固有的冗余内存访问，因此在此类任务上，RDU 的效率明显高于 GPU。借助这一设计，RDU 可在远小于 GPU 的占用空间内实现更高的性能。

SambaNova 基于这套架构开发了多个平台，让企业和开发者充分利用 RDU 处理器及开源模型。


## 安装与配置 {#installation-and-setup}

安装集成包：

```bash
pip install langchain-sambanova
```

```bash uv
uv add langchain-sambanova
```


## API 密钥 {#api-key}
将 API 密钥设置为环境变量：

如果你使用 SambaCloud，请申请 [API 密钥](http://cloud.sambanova.ai/apis?utm_source=langchain&utm_medium=external&utm_campaign=cloud_signup)，并将其设置为环境变量：

```bash
export SAMBANOVA_API_KEY="your-sambacloud-api-key-here"
```

如果你使用 SambaStack，请将基础 URL 和 API 密钥设为环境变量：

```bash
export SAMBANOVA_API_BASE="your-sambastack-envirronment-base-url-here"
export SAMBANOVA_API_KEY="your-sambastack-api-key-here"
```


## 对话模型 {#chat-models}

有关 `ChatSambaNova` 组件的详细说明，请参阅[使用示例](/oss/integrations/chat/sambanova)。

```python
from langchain_sambanova import ChatSambaNova
```


## 嵌入模型 {#embedding-models}

有关 `SambaNovaEmbeddings` 组件的详细说明，请参阅[使用示例](/oss/integrations/embeddings/sambanova)。

```python
from langchain_sambanova import SambaNovaEmbeddings
```

[SambaNova API 参考](https://docs.sambanova.ai/cloud/api-reference)
