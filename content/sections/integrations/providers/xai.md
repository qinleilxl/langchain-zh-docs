---
title: "xAI integrations"
titleZh: "xAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/xai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 xAI。"
---

# xAI 集成

> [!WARNING]
>
> 本页介绍 [xAI](https://docs.x.ai/docs/overview) 提供的 Grok 模型。请勿将其与另一家从事 AI 硬件和软件的公司 [Groq](https://console.groq.com/docs/overview) 混淆。有关后者，请参阅 [Groq 提供商页面](/oss/integrations/providers/groq)。


[xAI](https://console.x.ai) 提供用于调用 Grok 模型的 API。此示例介绍如何通过 LangChain 调用 xAI 模型。

## 安装 {#installation}

```python
pip install -U langchain-xai
```

## 环境变量 {#environment}

使用 xAI 需要[创建 API 密钥](https://console.x.ai/)。可以通过初始化参数 `xai_api_key` 传入密钥，也可以将其设置为环境变量 `XAI_API_KEY`。

## 示例 {#example}

有关详情和支持的功能，请参阅 [ChatXAI 文档](/oss/integrations/chat/xai)。

```python
# Querying chat models with xAI

from langchain_xai import ChatXAI

chat = ChatXAI(
    # xai_api_key="YOUR_API_KEY",
    model="grok-4",
)

# stream the response back from the model
stream = chat.stream_events("Tell me fun things to do in NYC", version="v3")
for token in stream.text:
    print(token, end="", flush=True)

# if you don't want to do streaming, you can use the invoke method
# chat.invoke("Tell me fun things to do in NYC")
```
