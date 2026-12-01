---
title: "Modelscope integrations"
titleZh: "ModelScope 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/modelscope"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ModelScope。"
---

# ModelScope 集成

> [ModelScope](https://www.modelscope.cn/home)（魔搭社区）是一个大型模型和数据集仓库。

本页介绍如何在 LangChain 中使用 ModelScope 生态系统。
文档分为两部分：先说明如何安装和配置，再提供各个 ModelScope 封装的参考。

## 安装 {#installation}

```bash pip
pip install -U langchain-modelscope-integration
```

```bash uv
uv add langchain-modelscope-integration
```

前往 [ModelScope](https://modelscope.cn/) 注册并生成 [SDK 令牌](https://modelscope.cn/my/myaccesstoken)，然后设置环境变量 `MODELSCOPE_SDK_TOKEN`：

```bash
export MODELSCOPE_SDK_TOKEN=<your_sdk_token>
```

## 对话模型 {#chat-models}

`ModelScopeChatEndpoint` 类提供 ModelScope 的对话模型。请参阅 [ModelScope API 文档中的可用模型](https://www.modelscope.cn/docs/model-service/API-Inference/intro)。

```python
from langchain_modelscope import ModelScopeChatEndpoint

llm = ModelScopeChatEndpoint(model="Qwen/Qwen2.5-Coder-32B-Instruct")
llm.invoke("Sing a ballad of LangChain.")
```

## 嵌入模型 {#embeddings}

`ModelScopeEmbeddings` 类提供 ModelScope 的嵌入模型。

```python
from langchain_modelscope import ModelScopeEmbeddings

embeddings = ModelScopeEmbeddings(model_id="damo/nlp_corom_sentence-embedding_english-base")
embeddings.embed_query("What is the meaning of life?")
```

## 大语言模型 {#llms}
`ModelScopeEndpoint` 类提供 ModelScope 的大语言模型。

```python
from langchain_modelscope import ModelScopeEndpoint

llm = ModelScopeEndpoint(model="Qwen/Qwen2.5-Coder-32B-Instruct")
llm.invoke("The meaning of life is")
```
