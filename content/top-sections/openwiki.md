---
descriptionZh: 用 OpenWiki 命令行工具为代码仓库生成和维护 Markdown 知识库，给编程智能体提供可复用的上下文。
---

# OpenWiki 概览

OpenWiki 是开源命令行工具。它把仓库的架构、集成、评估和常用工作流程整理成 Markdown，供编程智能体在接任务时先阅读。智能体可以先读概览，再去源代码核实相关细节，不必每次都重新摸索整个仓库。人也可以直接读这些文件，或用本地可视化界面浏览。OpenWiki 基于 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)，可选用 LangSmith 记录运行轨迹。

## 生成第一个仓库知识库 {#get-started}

官方快速开始要求 Node.js 22.22.0 或更新版本。在目标仓库根目录执行：

```bash
npm install -g openwiki
openwiki --init
```

首次交互运行会提示选择模型提供商和模型，填写所需凭据，以及是否连接 LangSmith。配置和凭据保存在本机的 `~/.openwiki/.env`；不要将它们提交到仓库。把私有代码交给外部模型之前，先核对项目政策和模型服务的数据处理方式。

生成结束后，查看 `openwiki/`、仓库根目录的 `AGENTS.md`，以及已有的 `CLAUDE.md` 是否被更新。重点核对对外入口、架构关系和运行命令是否与源码一致。仓库专用的生成范围和优先级写在 `openwiki/INSTRUCTIONS.md`，普通的重新生成和更新不会重写该文件。

```bash
openwiki visualize
openwiki --update
```

第一个命令启动本地可视化界面；第二个命令用于代码变更后的增量刷新。不要把重新运行 `--init` 当成增量更新：它会从头生成仓库知识库和事实声明。

## 代码模式与个人模式 {#modes}

| 模式 | 初始化命令 | 输出位置 | 适用场景 |
| --- | --- | --- | --- |
| 代码模式（默认） | `openwiki --init` | 当前仓库的 `openwiki/` | 团队仓库文档、工程约定、代码导航 |
| 个人模式 | `openwiki personal --init` | `~/.openwiki/wiki` | 汇总个人允许的资料来源，维护本地知识库 |

不带 `personal` 的 `--init` 和 `--update` 都在代码模式下运行。个人模式更新使用 `openwiki personal --update`。

## 进一步使用 {#capabilities}

- **事实来源**：代码模式会在 `openwiki/.claims/` 保存事实声明及支持它们的源证据，便于代码变更后找出需要更新的条目。
- **协作**：先审阅生成的差异，再考虑提交给团队。多个关联仓库可以组成工作区，也可以通过 MCP 搜索和读取知识库。
- **持续更新**：生成质量符合预期后，再考虑在 CI 中定期刷新，让生成的改动进入正常的代码审阅流程。

[官方快速开始（英文）](https://docs.langchain.com/oss/openwiki/quickstart)包含提供商配置和运行选项；[官方 CLI 参考（英文）](https://docs.langchain.com/oss/openwiki/cli-reference)列出命令和参数。
