---
title: Quickstart
titleZh: 快速开始
source: https://docs.langchain.com/oss/openwiki/quickstart
status: translated
descriptionZh: 安装 OpenWiki，配置模型提供商，生成你的第一个 Wiki。
---

# 快速开始

OpenWiki 是一个命令行工具，用于编写和维护代码库或个人知识的 Markdown Wiki。编程智能体可把它作为长期使用的上下文，不必反复探查项目架构、集成和其他仓库细节，从而节省时间和令牌。人也可以阅读这些文档，不过智能体是主要读者。本指南会带你完成安装、提供商配置和首次生成。想先了解功能，请参阅 [OpenWiki 概览](/oss/openwiki/overview)。

## 安装并生成仓库文档 {#install-and-generate-repository-docs}

<Steps>
<Step title="安装 CLI">

OpenWiki 需要 [Node.js 22.22.0 或更高版本](https://nodejs.org)。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install -g openwiki
```

在 Windows 上建议使用 `npm` 或 `pnpm`。通过 Bun 安装时可能会回退到编译原生依赖 `better-sqlite3`，此时可能需要安装 Visual Studio Build Tools 的「使用 C++ 的桌面开发」工作负载。

</Step>
<Step title="在仓库中初始化">

在仓库根目录运行下面的命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki --init
```

首次运行交互模式时，OpenWiki 会询问：

- 推理服务提供商和模型
- 提供商 API 密钥或同等凭据
- 用于轨迹跟踪的 LangSmith API 密钥（可选）
- 用于补充 Wiki 内容的 LangSmith 项目（从其运行轨迹读取）

OpenWiki 会把配置和密钥保存在 `~/.openwiki/.env`。

再次运行 `--init` 会从头重新生成仓库 Wiki 和事实声明，但保留 `openwiki/INSTRUCTIONS.md`。如果运行中断，且检出的仓库仍保留在本地，可以根据 `openwiki/.run.json` 继续运行。

若想在编程智能体中使用 OpenWiki，而不单独启动模型会话，请参阅[编程智能体集成](/oss/openwiki/integrations)。生成 Wiki 后，可以[搜索它，或把相关仓库链接起来](/oss/openwiki/search-and-link)。

</Step>
<Step title="审阅生成的 Wiki">

OpenWiki 把文档写到仓库里的 `openwiki/`，包括快速入门页面和各个主题页。它会在仓库根目录创建或更新 `AGENTS.md` 中的指引，告诉编程智能体从 Wiki 获取代码库的上下文。如果已经存在 `CLAUDE.md`，OpenWiki 会更新其中由它维护的区块，以引用 `@AGENTS.md`。用于支撑页面事实的材料保存在 `openwiki/.claims/`。

特定于仓库的 Wiki 指令保存在 `openwiki/INSTRUCTIONS.md`。OpenWiki 根据这个文件确定生成范围和优先事项。可以直接编辑该文件，也可以在聊天中让 OpenWiki 调整指令，例如 `openwiki "Update openwiki/INSTRUCTIONS.md to focus on the public API"`。正常执行 `--init` 与 `--update` 不会重写这个文件。

要在浏览器里查看 Wiki，请运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki visualize
```

该命令会打开本地交互式节点图，并在旁边显示 Markdown 阅读界面。详情见[可视化 Wiki](/oss/openwiki/visualize)。

</Step>
<Step title="保持文档更新">

代码更改后，刷新文档：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki --update
```

在代码模式下，若源证据变更，更新过程还会重新核对已经失效的事实声明。要在 CI 中自动更新，可参阅[自动更新](/oss/openwiki/automate-updates)。

</Step>
</Steps>

## 个人 Wiki（可选） {#personal-wiki-optional}

如果想初始化个人知识库，而不生成仓库文档：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki personal --init
```

个人模式把内容写到 `~/.openwiki/wiki`，可以读取已配置的连接器，包括本地 Git 仓库、自定义 MCP、Gmail、Notion、网页搜索、Hacker News 和 X/Twitter。详情见[个人模式](/oss/openwiki/personal-mode)。

## 交互运行和单次运行 {#interactive-and-one-shot-runs}

直接执行 `openwiki` 会对当前仓库开启代码模式的交互式会话。传入消息即可从指定的请求开始：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki "Please generate documentation for this repository"
```

添加 `-p` 或 `--print` 可进行一次非交互式运行，打印最终回复后退出：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
openwiki -p "Summarize what you can do"
```

在聊天中，可以用 `/api-key` 更新当前提供商的 API 密钥，用 `/langsmith-key` 更新或清除 LangSmith 跟踪凭据，用 `/effort` 设置受支持模型的推理强度。

## 使用 LangSmith 跟踪执行 {#trace-with-langsmith}

初次配置时提供 LangSmith API 密钥，即可把 OpenWiki 的运行轨迹发到名为 `openwiki` 的 LangSmith 项目。也可以在 `~/.openwiki/.env` 或进程环境中设置：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=your-key
LANGCHAIN_TRACING_V2=true
LANGCHAIN_PROJECT=openwiki
```

如果想把 LangSmith 轨迹作为补充仓库 Wiki 的资料（这与跟踪 OpenWiki 自身的运行不同），请参阅 [LangSmith 连接器](/oss/openwiki/code-mode#langsmith-connector)。

## 后续步骤 {#next-steps}

- [代码模式](/oss/openwiki/code-mode)：仓库 Wiki、事实声明、OKF 输出和智能体指令文件
- [编程智能体集成](/oss/openwiki/integrations)：在不同编程智能体中运行 OpenWiki
- [搜索和链接 Wiki](/oss/openwiki/search-and-link)：MCP 搜索和读取，以及跨多个仓库的工作区
- [个人模式](/oss/openwiki/personal-mode)：本地个人知识库与连接器
- [模型提供商](/oss/openwiki/providers)：支持的提供商和凭据
- [自动更新](/oss/openwiki/automate-updates)：GitHub Actions、GitLab CI 和 Bitbucket Pipelines
- [CLI 命令参考](/oss/openwiki/cli-reference)：命令、参数和连接器子命令

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/quickstart.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
