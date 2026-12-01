---
title: "Tavily integrations"
titleZh: "Tavily 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/tavily"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Tavily。"
---

# Tavily 集成

[Tavily](https://tavily.com) 是专为 AI 智能体设计的搜索引擎，提供搜索、提取、抓取和站点结构映射 API，让开发者能在应用中使用实时网络信息。Tavily 致力于从可信来源提供可靠、符合事实的信息，提高 AI 生成内容和推理的准确性与可信度。

`langchain-tavily` 将 Tavily 的 Search、Extract、Crawl 和 Map 端点封装为 LangChain 工具。

## 安装与配置 {#installation-and-setup}

为 LangChain Python 安装 Tavily 集成包：

```bash pip
pip install langchain-tavily
```

```bash uv
uv add langchain-tavily
```

[创建 Tavily API 密钥](https://app.tavily.com)，并将其设置为名为 `TAVILY_API_KEY` 的环境变量：

```bash
export TAVILY_API_KEY="your-api-key"
```

## 工具 {#tools}

### TavilySearch {#tavilysearch}

此搜索工具从 Tavily Search API 获取实时结果，结果可直接供大语言模型使用。

请参阅[使用示例](/oss/integrations/tools/tavily_search)。

```python
from langchain_tavily import TavilySearch
```

### TavilyExtract {#tavilyextract}

此工具返回一个或多个 URL 经清理和解析后的内容。

请参阅[使用示例](/oss/integrations/tools/tavily_extract)。

```python
from langchain_tavily import TavilyExtract
```

### TavilyCrawl {#tavilycrawl}

此工具可从基础 URL 出发，以结构化方式遍历网站，可选用自然语言指令及路径或域名筛选条件。

请参阅[使用示例](/oss/integrations/tools/tavily_crawl)。

```python
from langchain_tavily import TavilyCrawl
```

### TavilyMap {#tavilymap}

此工具可查看网站的 URL 结构，无需提取页面内容。

请参阅[使用示例](/oss/integrations/tools/tavily_map)。

```python
from langchain_tavily import TavilyMap
```

## 组件参考 {#components-reference}

| 类 | 抽象类型 | 导入路径 | 说明 |
|-------|-------------|-------------|-------------|
| [`TavilySearch`](https://reference.langchain.com/python/langchain-tavily/tavily_search/TavilySearch) | 工具 | `from langchain_tavily import TavilySearch` | 返回 Tavily Search API 的搜索结果。 |
| [`TavilyExtract`](https://reference.langchain.com/python/langchain-tavily/tavily_extract/TavilyExtract) | 工具 | `from langchain_tavily import TavilyExtract` | 从一个或多个 URL 提取清理后的内容。 |
| [`TavilyCrawl`](https://reference.langchain.com/python/langchain-tavily/tavily_crawl/TavilyCrawl) | 工具 | `from langchain_tavily import TavilyCrawl` | 从基础 URL 开始抓取网站，支持控制抓取深度和广度。 |
| [`TavilyMap`](https://reference.langchain.com/python/langchain-tavily/tavily_map/TavilyMap) | 工具 | `from langchain_tavily import TavilyMap` | 查看网站的 URL 结构，无需提取页面内容。 |
