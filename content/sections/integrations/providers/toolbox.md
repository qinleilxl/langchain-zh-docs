---
title: "Mcp toolbox integrations"
titleZh: "MCP Toolbox 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/toolbox"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MCP Toolbox。"
---

# MCP Toolbox 集成

LangChain 中的 [MCP Toolbox](https://mcp-toolbox.dev/documentation/introduction/) 可为智能体配备一组工具。智能体收到查询后，可以从 MCP Toolbox 提供的工具中挑选最合适的一个来处理请求。

## MCP Toolbox 是什么？ {#what-is-it}

MCP Toolbox 本质上是一个工具容器。它就像智能体的多功能工具，可以容纳你创建的任意工具。智能体会根据用户输入来决定具体使用哪个工具。

当智能体需要执行多类任务，而这些任务又各自需要不同能力时，这一方式尤其有用。

## 安装 {#installation}

首先安装所需的软件包：

```bash pip
pip install toolbox-langchain
```

```bash uv
uv add toolbox-langchain
```

## 教程 {#tutorial}

如需了解如何创建、配置 MCP Toolbox 并将其用于智能体，请参阅详细的 Jupyter Notebook 教程，其中给出了完整的操作步骤。

**[➡️ 查看完整教程](/oss/integrations/tools/mcp_toolbox)**。
