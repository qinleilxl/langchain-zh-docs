---
title: "Prediction guard integrations"
titleZh: "Prediction Guard 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/predictionguard"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Prediction Guard。"
---

# Prediction Guard 集成

本页介绍如何在 LangChain 中使用 Prediction Guard 生态系统。
文档分为两部分：先介绍安装和配置，再提供各个 Prediction Guard 封装的参考。

此集成在 [langchain-predictionguard](https://github.com/predictionguard/langchain-predictionguard)
软件包中维护。

## 安装与配置 {#installation-and-setup}

- 安装 PredictionGuard 的 LangChain 合作伙伴软件包：

```bash pip
pip install langchain-predictionguard
```

```bash uv
uv add langchain-predictionguard
```

- 获取 Prediction Guard API 密钥（参阅 [Prediction Guard 文档](https://docs.predictionguard.com/)），并将其设置为环境变量 `PREDICTIONGUARD_API_KEY`。

## Prediction Guard 的 LangChain 集成 {#prediction-guard-langchain-integrations}
| API | 说明 | 端点文档 | 导入 | 使用示例 |
|---|---|---|---------------------------------------------------------|-------------------------------------------------------------------------------|
| 对话 | 构建对话机器人 | [对话](https://docs.predictionguard.com/api-reference/api-reference/chat-completions) | `from langchain_predictionguard import ChatPredictionGuard` | [`langchain-predictionguard`](https://github.com/predictionguard/langchain-predictionguard) |
| 补全 | 生成文本 | [补全](https://docs.predictionguard.com/api-reference/api-reference/completions) | `from langchain_predictionguard import PredictionGuard` | [PredictionGuard.ipynb](/oss/integrations/llms/predictionguard) |
| 文本嵌入 | 将字符串嵌入为向量 | [嵌入](https://docs.predictionguard.com/api-reference/api-reference/embeddings) | `from langchain_predictionguard import PredictionGuardEmbeddings` | [PredictionGuard 嵌入](https://docs.predictionguard.com/api-reference/api-reference/embeddings) |

## 入门 {#getting-started}

## 对话模型 {#chat-models}

### Prediction Guard 对话模型 {#prediction-guard-chat}

请参阅[使用示例](https://github.com/predictionguard/langchain-predictionguard)。

```python
from langchain_predictionguard import ChatPredictionGuard
```

#### 用法 {#usage}

```python
# If predictionguard_api_key is not passed, default behavior is to use the `PREDICTIONGUARD_API_KEY` environment variable.
chat = ChatPredictionGuard(model="Hermes-3-Llama-3.1-8B")

chat.invoke("Tell me a joke")
```

## 嵌入模型 {#embedding-models}

### Prediction Guard 嵌入模型 {#prediction-guard-embeddings}

请参阅[使用示例](https://docs.predictionguard.com/api-reference/api-reference/embeddings)。

```python
from langchain_predictionguard import PredictionGuardEmbeddings
```

#### 用法 {#usage-2}
```python
# If predictionguard_api_key is not passed, default behavior is to use the `PREDICTIONGUARD_API_KEY` environment variable.
embeddings = PredictionGuardEmbeddings(model="bridgetower-large-itm-mlm-itc")

text = "This is an embedding example."
output = embeddings.embed_query(text)
```

## 大语言模型 {#llms}

### Prediction Guard 大语言模型 {#prediction-guard-llm}

请参阅[使用示例](/oss/integrations/llms/predictionguard)。

```python
from langchain_predictionguard import PredictionGuard
```

#### 用法 {#usage-3}
```python
# If predictionguard_api_key is not passed, default behavior is to use the `PREDICTIONGUARD_API_KEY` environment variable.
llm = PredictionGuard(model="Hermes-2-Pro-Llama-3-8B")

llm.invoke("Tell me a joke about bears")
```
