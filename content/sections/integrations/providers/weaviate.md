---
title: "Weaviate integrations"
titleZh: "Weaviate 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/weaviate"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Weaviate。"
---

# Weaviate 集成

> [Weaviate](https://weaviate.io/) 是一个开源向量数据库，可以存储数据对象以及
> 你选用的机器学习模型生成的嵌入向量，并可扩展到数十亿个数据对象。


什么是 `Weaviate`？
- Weaviate 是开源数据库，也是一款向量搜索引擎。
- Weaviate 可以用类似类属性的方式存储 JSON 文档，并为这些文档附加机器学习向量，以在向量空间中表示它们。
- Weaviate 可以独立使用，由你自己提供向量；也可以搭配各种模块自动执行向量化并扩展核心功能。
- 可以通过 GraphQL API 轻松访问数据。
- Weaviate 旨在支持生产级向量搜索，将查询时间降到几毫秒。请查看[开源基准测试](https://weaviate.io/developers/weaviate/current/benchmarks/)，判断它是否适合你的使用场景。
- 通过[基础入门指南](https://weaviate.io/developers/weaviate/current/core-knowledge/basics.html)，不到五分钟就可以了解 Weaviate。

**深入了解 Weaviate：**

`Weaviate` 是低延迟向量搜索引擎，开箱即支持文本、图像等多种媒体类型。它提供语义搜索、问答提取、分类和可自定义模型（PyTorch、TensorFlow、Keras）等功能。Weaviate 从零开始用 Go 编写，同时存储对象和向量，因此既可将向量搜索与结构化筛选结合起来，又具备云原生数据库的容错能力。可通过 GraphQL、REST 和多种客户端编程语言访问这些功能。

## 安装与配置 {#installation-and-setup}

安装 Python SDK：

```bash pip
pip install langchain-weaviate
```

```bash uv
uv add langchain-weaviate
```


## 向量存储 {#vector-store}

`Weaviate` 索引的封装可以将索引用作向量存储，
用于语义搜索或示例选择。

按以下方式导入此向量存储：
```python
from langchain_weaviate import WeaviateVectorStore
```

有关 Weaviate 封装的详细用法，请参阅[此笔记本](/oss/integrations/vectorstores/weaviate)。
