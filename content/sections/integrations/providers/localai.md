---
title: "Localai integrations"
titleZh: "LocalAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/localai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LocalAI。"
---

# LocalAI 集成

> [LocalAI](https://localai.io/) 是一个免费、开源的 OpenAI 替代方案。
> `LocalAI` 提供与 OpenAI API 规范兼容的 REST API，可直接替换原接口以进行本地推理。
> 它支持多种模型系列及架构，
> 使用消费级硬件，即可在本机或自有环境运行大语言模型，
> 生成图像、音频等内容。

> [!INFO]
>
> `langchain-localai` 是 LocalAI 的第三方集成包，可让你在 LangChain 中轻松使用 LocalAI 服务。
> 源码发布在 [GitHub](https://github.com/mkhludnev/langchain-localai)。


## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-localai
```

```bash uv
uv add langchain-localai
```


## 嵌入模型 {#embedding-models}

请参阅[使用示例](https://localai.io/features/embeddings/index.html)。

## 重排器 {#reranker}

请参阅[使用示例](/oss/integrations/document_transformers/localai_rerank)。
