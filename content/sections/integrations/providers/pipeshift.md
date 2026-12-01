---
title: "Pipeshift integrations"
titleZh: "Pipeshift 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/pipeshift"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Pipeshift。"
---

# Pipeshift 集成

> [Pipeshift](https://pipeshift.com) 是一个面向开源大语言模型的微调和推理平台。

- 使用你自己的数据集，微调多个大语言模型。一键开始推理，并可扩展至数百万规模。

## 安装与配置 {#installation-and-setup}

- 安装 Pipeshift 集成包。

  ```bash
  pip install langchain-pipeshift
  ```

- 在 [Pipeshift](https://pipeshift.com) 注册，获取 Pipeshift API 密钥。

### 身份验证 {#authentication}

你可以通过以下任一种方式使用 Pipeshift API 密钥进行身份验证：

1. 将 API 密钥设置为环境变量 `PIPESHIFT_API_KEY`。

    ```python
    import os

    os.environ["PIPESHIFT_API_KEY"] = "<your_api_key>"
    ```

2. 向 Pipeshift 的大语言模型模块或对话模块传入 `api_key`。

    ```python
    llm = Pipeshift(api_key="<your_api_key>", model="meta-llama/Meta-Llama-3.1-8B-Instruct", max_tokens=512)

    # Or use the chat model
    chat = ChatPipeshift(api_key="<your_api_key>", model="meta-llama/Meta-Llama-3.1-8B-Instruct", max_tokens=512)
    ```

## 对话模型 {#chat-models}

请参阅[示例](https://github.com/pipeshift-org/langchain-pipeshift)。

```python
from langchain_pipeshift import ChatPipeshift
```
## 大语言模型 {#llms}

请参阅[示例](/oss/integrations/llms/pipeshift)。

```python
from langchain_pipeshift import Pipeshift
```
