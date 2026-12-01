---
title: "Application structure"
titleZh: "应用结构"
source: "https://docs.langchain.com/oss/python/langgraph/application-structure"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 应用结构

LangGraph 应用包含一张或多张图、配置文件（`langgraph.json`）、一份声明依赖的文件，以及可选的环境变量文件 `.env`。

本指南展示典型的应用结构，以及通过 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 部署应用所需的配置。

> [!NOTE]
>
> LangSmith Agent Server 托管服务负责 LangGraph 智能体的部署和扩缩容，同时处理基础设施和运维。你可以直接从代码仓库部署长时间运行的有状态智能体。详情见[部署文档](https://docs.langchain.com/langsmith/deployment.md)。

## 核心概念 {#key-concepts}

要通过 LangSmith 部署，请提供以下信息：

1. 一份 [LangGraph 配置文件](#configuration-file-concepts)（`langgraph.json`），指定应用使用的依赖、图和环境变量。
2. 实现应用逻辑的[图](#graphs)。
3. 一份声明应用运行所需[依赖](#dependencies)的文件。
4. 应用运行所需的[环境变量](#environment-variables)。

## 文件结构 {#file-structure}

下面是几种应用目录结构示例：

> [tab] Python（requirements.txt）
>
> ```plaintext theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> my-app/
> ├── my_agent # all project code lies within here
> │   ├── utils # utilities for your graph
> │   │   ├── __init__.py
> │   │   ├── tools.py # tools for your graph
> │   │   ├── nodes.py # node functions for your graph
> │   │   └── state.py # state definition of your graph
> │   ├── __init__.py
> │   └── agent.py # code for constructing your graph
> ├── .env # environment variables
> ├── requirements.txt # package dependencies
> └── langgraph.json # configuration file for LangGraph
> ```

> [tab] Python（pyproject.toml）
>
> ```plaintext theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> my-app/
> ├── my_agent # all project code lies within here
> │   ├── utils # utilities for your graph
> │   │   ├── __init__.py
> │   │   ├── tools.py # tools for your graph
> │   │   ├── nodes.py # node functions for your graph
> │   │   └── state.py # state definition of your graph
> │   ├── __init__.py
> │   └── agent.py # code for constructing your graph
> ├── .env # environment variables
> ├── langgraph.json  # configuration file for LangGraph
> └── pyproject.toml # dependencies for your project
> ```

> [!NOTE]
>
> LangGraph 应用的目录结构取决于编程语言和所用的包管理器。

<a id="configuration-file-concepts"></a>

## 配置文件 {#configuration-file}

JSON 文件 `langgraph.json` 用于指定部署 LangGraph 应用所需的依赖、图、环境变量和其他设置。

JSON 文件支持的所有字段见 [LangGraph 配置文件参考](https://docs.langchain.com/langsmith/cli.md#configuration-file)。

> [!TIP]
>
> [LangGraph CLI](https://docs.langchain.com/langsmith/cli.md) 默认读取当前目录中的 `langgraph.json` 配置文件。

### 示例 {#examples}

* 依赖包含一个自定义的本地包和 `langchain_openai` 包。
* 从文件 `./your_package/your_file.py` 的 `variable` 变量加载一张图。
* 从 `.env` 文件加载环境变量。

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["langchain_openai", "./your_package"],
  "graphs": {
    "my_agent": "./your_package/your_file.py:agent"
  },
  "env": "./.env"
}
```

## 依赖 {#dependencies}

LangGraph 应用可能依赖其他 Python 软件包。

通常需要提供以下信息，才能正确安装依赖：

1. 在目录中放一份声明依赖的文件，例如 `requirements.txt`、`pyproject.toml` 或 `package.json`。

2. 在 [LangGraph 配置文件](#configuration-file-concepts)中用 `dependencies` 字段声明运行应用所需的依赖。

3. 如果还需要二进制文件或系统库，可以通过 [LangGraph 配置文件](#configuration-file-concepts)中的 `dockerfile_lines` 字段指定。

## 图 {#graphs}

在 [LangGraph 配置文件](#configuration-file-concepts)中用 `graphs` 字段指定部署后的 LangGraph 应用会提供哪些图。

配置文件可声明一张或多张图。每张图由唯一名称和路径标识；路径指向已编译的图，或指向构建该图的函数。

## 环境变量 {#environment-variables}

如果在本地运行已部署的 LangGraph 应用，可在 [LangGraph 配置文件](#configuration-file-concepts)的 `env` 字段中设置环境变量。

在生产环境部署时，通常应直接在部署环境中设置环境变量。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/application-structure.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
