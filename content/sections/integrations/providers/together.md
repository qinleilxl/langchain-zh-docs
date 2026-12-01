---
title: "Together AI integrations"
titleZh: "Together AI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/together"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Together AI。"
---

# Together AI 集成

[Together AI](https://www.together.ai/) 提供 API，只需几行代码就能调用 [50 多个领先的开源模型](https://docs.together.ai/docs/inference-models)。

此示例讲解如何通过 LangChain 调用 Together AI 模型。

## 安装 {#installation}

```python
pip install -U langchain-together
```

## 环境变量 {#environment}

使用 Together AI 需要 API 密钥，可前往
[api.together.ai/settings/api-keys](https://api.together.ai/settings/api-keys) 获取。获取后，可以通过初始化参数
`together_api_key` 传入，也可以将其设置为环境变量 `TOGETHER_API_KEY`。

## 示例 {#example}

```python
# Querying chat models with Together AI

from langchain_together import ChatTogether

# choose from our 50+ models here: https://docs.together.ai/docs/inference-models
chat = ChatTogether(
    # together_api_key="YOUR_API_KEY",
    model="meta-llama/Llama-3-70b-chat-hf",
)

# stream the response back from the model
stream = chat.stream_events("Tell me fun things to do in NYC", version="v3")
for token in stream.text:
    print(token, end="", flush=True)

# if you don't want to do streaming, you can use the invoke method
# chat.invoke("Tell me fun things to do in NYC")
```

```python
# Querying code and language models with Together AI

from langchain_together import Together

llm = Together(
    model="codellama/CodeLlama-70b-Python-hf",
    # together_api_key="..."
)

print(llm.invoke("def bubble_sort(): "))
```
