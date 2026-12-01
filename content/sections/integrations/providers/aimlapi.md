---
title: "AI/ML API integrations"
titleZh: "AI/ML API 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/aimlapi"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 AI/ML API。"
---

# AI/ML API 集成

> [AI/ML API](https://aimlapi.com/app/?utm_source=langchain&utm_medium=github&utm_campaign=integration) 通过单一 API 提供 300 多个托管的基础模型（如 DeepSeek、Gemini、GPT），并提供企业级可用性和吞吐量。

## 安装与配置 {#installation-and-setup}

- 安装 AI/ML API 集成包。

  ```bash
  pip install langchain-aimlapi
  ```

- 在 [aimlapi.com](https://aimlapi.com/app/?utm_source=langchain&utm_medium=github&utm_campaign=integration) 创建账号并生成 API 密钥。
- 设置环境变量 `AIMLAPI_API_KEY` 以进行身份验证。

```python
import os

os.environ["AIMLAPI_API_KEY"] = "aimlapi_..."
```

## 对话模型 {#chat-models}

请参阅[使用示例](https://docs.aimlapi.com/)。

```python
from langchain_aimlapi import ChatAimlapi
```

## 大语言模型 {#llms}

请参阅[使用示例](/oss/python/integrations/llms/aimlapi)。

```python
from langchain_aimlapi import AimlapiLLM
```

## 嵌入模型 {#embedding-models}

请参阅[使用示例](https://docs.aimlapi.com/)。

```python
from langchain_aimlapi import AimlapiEmbeddings
```
