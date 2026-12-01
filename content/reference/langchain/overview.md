---
title: LangChain 参考
kind: module
source: https://reference.langchain.com/python/langchain/overview
descriptionZh: 浏览构成 LangChain 生态系统的 Python 软件包及各包的用途。
status: translated
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

# LangChain 参考 {#langchain-reference}

欢迎查阅 [LangChain](https://github.com/langchain-ai/langchain) 软件包参考。

大多数用户主要使用 [`langchain`](https://reference.langchain.com/python/langchain) 主包，其中包含构建大语言模型应用所需的实现。下列软件包构成 LangChain 生态系统的基础，各自承担不同的职责：

- [`langchain`](https://reference.langchain.com/python/langchain) 构建大语言模型应用的主要入口。
- [`langchain-core`](https://reference.langchain.com/python/langchain-core) LangChain 生态系统共用的基础接口与抽象。
- [`langchain-text-splitters`](https://reference.langchain.com/python/langchain-text-splitters) 用于文档处理的文本切分工具。
- [`langchain-mcp-adapters`](https://reference.langchain.com/python/langchain-mcp-adapters) 在 LangChain 和 LangGraph 应用中使用 MCP 工具。
- [`langchain-tests`](https://reference.langchain.com/python/langchain-tests) 用于验证 LangChain 集成包实现的标准测试套件。
- [`langchain-classic`](https://reference.langchain.com/python/langchain-classic) 早期的 LangChain 实现与组件。

> [!NOTE]
> **集成软件包**
>
> 要接入大语言模型、向量存储、工具或其他第三方服务，请查阅[集成参考](/sections/integrations/)。
