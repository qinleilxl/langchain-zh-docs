---
title: "Dell integrations"
titleZh: "Dell 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/dell"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Dell。"
---

# Dell 集成

Dell 是一家全球科技公司，提供多种硬件、软件和服务，
其中包括 AI 解决方案。其 AI 产品包括专为 AI 工作负载设计的基础设施，
例如 Dell PowerScale 存储系统，
该系统针对 AI 数据管理做了优化。

## PowerScale {#powerscale}

Dell [PowerScale](https://www.dell.com/en-us/shop/powerscale-family/sf/powerscale) 是一套
搭载业界领先的 OneFS 文件系统的企业级横向扩展存储系统，
可在本地或云端部署。

### 安装与配置 {#installation-and-setup}

```bash pip
pip install powerscale-rag-connector[langchain]
```

```bash uv
uv add powerscale-rag-connector[langchain]
```

### 文档加载器 {#document-loaders}

有关详情，请参阅[可用的 PowerScale 加载器](/oss/integrations/document_loaders/powerscale)。
