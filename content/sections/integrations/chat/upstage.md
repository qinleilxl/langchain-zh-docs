---
title: "ChatUpstage integration"
titleZh: "ChatUpstage 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/upstage"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatUpstage 对话模型。"
integration:
  name: ChatUpstage
  pypi: langchain-upstage
---

# ChatUpstage 集成

本笔记本介绍如何开始使用 Upstage 对话模型。

## 安装 {#installation}

安装 `langchain-upstage` 包。

```bash
pip install -U langchain-upstage
```

## 配置环境 {#environment-setup}

请务必设置以下环境变量：

- `UPSTAGE_API_KEY`：从 [Upstage 控制台](https://console.upstage.ai/)获得的 Upstage API 密钥。

## 用法 {#usage}

```python
import os

os.environ["UPSTAGE_API_KEY"] = "YOUR_API_KEY"
```

```python
from langchain_core.prompts import ChatPromptTemplate
from langchain_upstage import ChatUpstage

chat = ChatUpstage()
```

```python
# using chat invoke
chat.invoke("Hello, how are you?")
```

```python
# using chat stream
stream = chat.stream_events("Hello, how are you?", version="v3")
for token in stream.text:
    print(token, end="", flush=True)
```

## 构建链 {#chaining}

```python
# using chain
prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful assistant that translates English to French."),
        ("human", "Translate this sentence from English to French. {english_text}."),
    ]
)
chain = prompt | chat

chain.invoke({"english_text": "Hello, how are you?"})
```
