---
title: "Parallel integrations"
titleZh: "Parallel 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/parallel"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Parallel。"
---

# Parallel 集成

本页介绍 LangChain 与 [Parallel](https://platform.parallel.ai/) 的所有集成。

## 安装与配置 {#installation-and-setup}

`Parallel` 集成由独立的[合作伙伴软件包](https://pypi.org/project/langchain-parallel/)提供：

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

将环境变量 `PARALLEL_API_KEY` 设置为你的 Parallel API 密钥。可在 [platform.parallel.ai](https://platform.parallel.ai) 注册获取密钥。

## 对话模型 {#chat-models}

<CardGroup cols={2}>
<Card title="ChatParallel" href="/oss/integrations/chat/parallel" cta="快速入门" icon="message" arrow>
兼容 OpenAI 的对话模型，可选用网络调研功能。调研服务层级支持为每个字段提供引用。
</Card>
</CardGroup>

## 工具 {#tools}

<CardGroup cols={2}>
<Card title="ParallelSearchTool" href="/oss/integrations/tools/parallel_search" cta="快速入门" icon="search" arrow>
搜索网页并返回适合大语言模型使用的结构化摘录。
</Card>
<Card title="ParallelExtractTool" href="/oss/integrations/tools/parallel_extract" cta="快速入门" icon="file-text" arrow>
从一组 URL 中提取清理后的 Markdown 内容。
</Card>
<Card title="ParallelFindAllTool" href="/oss/integrations/tools/parallel_findall" cta="快速入门" icon="layers-subtract" arrow>
找出符合一组布尔匹配条件的实体。
</Card>
<Card title="Task API" href="/oss/integrations/tools/parallel_task" cta="快速入门" icon="list-check" arrow>
运行调研级任务，包括单次临时任务、深度调研和批量数据补全。相关工具为 `ParallelTaskRunTool`、`ParallelDeepResearch`、`ParallelTaskGroup`、`ParallelEnrichment`。
</Card>
<Card title="ParallelMonitor" href="/oss/integrations/tools/parallel_monitor" cta="快速入门" icon="radar" arrow>
设定查询的执行频率，当出现相关新内容时接收事件通知。
</Card>
</CardGroup>

## 检索器 {#retrievers}

<CardGroup cols={2}>
<Card title="ParallelSearchRetriever" href="/oss/integrations/retrievers/parallel" cta="快速入门" icon="square-poll-vertical" arrow>
基于 Parallel Search 的 `BaseRetriever`。返回 `list[Document]`，可直接接入任意 RAG 流水线。
</Card>
</CardGroup>
