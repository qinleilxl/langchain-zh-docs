---
title: "Backend integrations"
titleZh: "后端集成"
source: "https://docs.langchain.com/oss/python/integrations/backends/index"
status: "translated"
descriptionZh: "适用于 Deep Agents 的文件系统后端。"
---

# 后端集成

浏览 Deep Agents 可用的文件系统后端，或向生态贡献自己的后端。参阅[后端文档](/oss/deepagents/backends)了解其工作原理。


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：[文档加载器](/oss/python/integrations/document_loaders) → [文本切分器](/oss/python/integrations/splitters) → [嵌入模型](/oss/python/integrations/embeddings) → [向量存储](/oss/python/integrations/vectorstores) → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：[沙箱](/oss/python/integrations/sandboxes) · **后端（当前页）** · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)


## 分享你的后端 {#share-your-backend}

自定义后端可将 Deep Agents 接入数据库、对象存储和虚拟文件系统等存储系统。你可以通过以下方式与社区分享：

<CardGroup cols={2}>
<Card title="实现自定义后端" icon="database" href="/oss/deepagents/backends#custom-backends" rich>
按照自定义后端指南构建自己的后端。
</Card>
<Card title="分享社区开发的后端" icon="users" href="https://github.com/langchain-ai/docs" rich>
向文档仓库提交 PR，将你的后端加入下表。
</Card>
</CardGroup>

## 全部后端 {#all-backends}

| 后端 | 说明 | 包 | 来源 |
|---------|-------------|---------|--------|
| [Azure Blob Backend](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-storage) | 基于 Azure Blob Storage 实现的 Deep Agents `BackendProtocol`。将智能体工作区文件、记忆和产出持久化到 Blob 容器。 | `langchain-azure-storage` | [`langchain-ai/langchain-azure`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-storage) |
| [MongoDB VFS Adapter](https://github.com/langchain-ai/langchain-mongodb/tree/main/libs/langchain-mongodb-deepagents-vfs) | 使用 MongoDB Atlas 的虚拟文件系统后端。将智能体的文件，包括记忆、产出和对话历史，持久化到 MongoDB 集合中。 | `langchain-mongodb-deepagents-vfs` | [`langchain-ai/langchain-mongodb`](https://github.com/langchain-ai/langchain-mongodb/tree/main/libs/langchain-mongodb-deepagents-vfs) |

有后端想分享？请[提交 PR](https://github.com/langchain-ai/docs)将它加入此处。


> [!INFO]
>
> 如需贡献集成，请参阅[贡献集成](/oss/contributing#add-a-new-integration)。
