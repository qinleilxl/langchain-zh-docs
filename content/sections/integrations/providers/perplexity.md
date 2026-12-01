---
title: "Perplexity integrations"
titleZh: "Perplexity 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/perplexity"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Perplexity。"
---

# Perplexity 集成

> [Perplexity](https://www.perplexity.ai/pro) 提供强大的网络搜索功能，
> 包括无限次 Pro Search、增强的 AI 模型、不限量文件上传、
> 图像生成和 API 额度。
>
> 可查看[可用模型列表](https://docs.perplexity.ai/getting-started/models)。

## 安装与配置 {#installation-and-setup}

安装 Perplexity 的 LangChain 集成包：

```bash pip
pip install langchain-perplexity
```

```bash uv
uv add langchain-perplexity
```

从 [Perplexity API 密钥管理页面](https://www.perplexity.ai/account/api/keys)获取 API 密钥，并将其设置为环境变量 `PERPLEXITY_API_KEY`（或 `PPLX_API_KEY`）。详情见 [Perplexity 入门指南](https://docs.perplexity.ai/docs/getting-started)。

## 对话模型 {#chat-models}

请参阅多个 [Perplexity 使用示例](/oss/integrations/chat/perplexity)。

```python
from langchain_perplexity import ChatPerplexity
```

向 `ChatPerplexity` 传入 `use_responses_api=True`，还可使其使用 [Perplexity Agent API](https://docs.perplexity.ai/api-reference/agent-api)。也可以传入 `tools=[{"type": "web_search"}]`，系统会自动启用。详情和示例请参阅对话模型页面的 [Agent API 支持](/oss/integrations/chat/perplexity#agent-api-support-use_responses_api)一节。

## 检索器 {#retriever}

在标准检索流水线中，可以用 [`PerplexitySearchRetriever`](/oss/integrations/retrievers/perplexity_search) 从 [Perplexity Search API](https://docs.perplexity.ai/docs/search/quickstart) 获取网络搜索结果，结果以 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象返回。

请参阅[使用示例](/oss/integrations/retrievers/perplexity_search)。

```python
from langchain_perplexity import PerplexitySearchRetriever
```

## 工具 {#tools}

可以将 Perplexity 用作智能体工具，让智能体能够访问 Perplexity Search API。

请参阅[使用示例](/oss/integrations/tools/perplexity_search)。

### PerplexitySearchResults {#perplexitysearchresults}

此工具查询 Perplexity Search API，返回包含搜索结果的 JSON 数组（标题、URL、摘要、日期和最后更新时间）。

```python
from langchain_perplexity import PerplexitySearchResults
```

## 嵌入模型 {#embedding-models}

可以使用 [`PerplexityEmbeddings`](/oss/integrations/embeddings/perplexity)，通过 [Perplexity Embeddings API](https://docs.perplexity.ai/api-reference/embeddings-post) 生成嵌入。

请参阅[使用示例](/oss/integrations/embeddings/perplexity)。

```python
from langchain_perplexity import PerplexityEmbeddings
```

## Deep Agents Code {#deep-agents-code}

在 [Deep Agents Code](/oss/deepagents/code/providers) 中可以直接将 Perplexity 用作模型提供商。

安装 Deep Agents Code 时添加 Perplexity 可选依赖项：

```bash uv
uv tool install 'deepagents-code[perplexity]'
```

然后设置 `PERPLEXITY_API_KEY`，在交互式 `/model` 模型选择器或配置中，用 `perplexity:` 前缀引用 Perplexity 模型（例如 `perplexity:sonar-pro`）。

## 组件参考 {#components-reference}

| 类 | 抽象类型 | 导入路径 | 说明 |
|-------|-------------|-------------|-------------|
| `ChatPerplexity` | 对话模型 | `from langchain_perplexity import ChatPerplexity` | 封装 Perplexity API 的对话模型，用于生成基于事实的对话补全。 |
| `PerplexitySearchRetriever` | 检索器 | `from langchain_perplexity import PerplexitySearchRetriever` | 将 Perplexity Search API 的结果以 `Document` 对象返回的检索器。 |
| `PerplexitySearchResults` | 工具 | `from langchain_perplexity import PerplexitySearchResults` | 将 Perplexity Search API 的结果作为 JSON 数组返回给智能体的工具。 |
| `PerplexityEmbeddings` | 嵌入模型 | `from langchain_perplexity import PerplexityEmbeddings` | 封装 Perplexity Embeddings API 的嵌入模型。 |
