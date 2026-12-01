---
descriptionZh: 了解如何向 LangChain、LangGraph 与 Deep Agents 上游报告问题、提出功能建议、改进文档和贡献代码。
---

# 参与贡献

本页介绍向 LangChain 生态的官方开源项目提交贡献的流程。本站是非官方中文文档；下面的 GitHub 仓库、议题和论坛属于上游项目。请根据改动所在的项目选择入口。

## 找对仓库 {#ways-to-contribute}

| 如果问题在这里 | 从对应上游入口查找 |
| --- | --- |
| LangChain Python 的模型、工具、消息或智能体接口 | [LangChain Issues（英文）](https://github.com/langchain-ai/langchain/issues) |
| LangGraph 的图编排、执行状态或恢复 | [LangGraph Issues（英文）](https://github.com/langchain-ai/langgraph/issues) |
| Deep Agents 的任务规划、文件后端或子智能体 | [Deep Agents Issues（英文）](https://github.com/langchain-ai/deepagents/issues) |
| 官方网页文档和示例 | [LangChain Docs Issues（英文）](https://github.com/langchain-ai/docs/issues) |

## 报告缺陷或提出功能建议 {#report-bugs}

1. 先搜索已有议题，确认是不是已知问题。一个议题尽量只描述一件事，相关议题可以相互链接。
2. 报告缺陷时，按仓库模板提供 Python 和依赖版本、最小可运行示例、预期行为和实际行为。贴出有用的错误信息，但移除密钥、账号信息和业务数据。
3. 提建议时，先说明具体用户和使用场景、现有方案为什么不够，以及怎样验证新增功能有用。没有重复提议时，可先在 [官方论坛（英文）](https://forum.langchain.com/c/oss-product-help-lc-and-lg/16)讨论。
4. 维护者可能需要更多信息才能筛选或复现。没有新信息时，不要反复催促。

## 改进文档或提交代码 {#issues-and-pull-request-requirements}

拼写错误和小修正可以直接提交 PR。新教程、指南、概念页面等较大改动，需要先关联议题，等维护者认可方案并把议题分配给你之后再开 PR。仅由静态扫描发现但没有在真实用法中验证的问题，先复现和核实，再决定是否报告。

提交前填写仓库 PR 模板，说明改了什么、为什么，以及做了哪些验证。用户能感知的新功能或行为修复，应加上 `## Release note` 并写清变化。改动有文档或示例影响时，一并更新。目录、运行命令与测试要求以各仓库当前文档为准。

- [提交文档修改的官方指南（英文）](https://docs.langchain.com/oss/python/contributing/documentation)
- [提交代码 PR 的官方指南（英文）](https://docs.langchain.com/oss/python/contributing/code)

## 发布一个新集成 {#build-a-new-integration}

新集成需要独立发布，而不是把包直接作为 PR 提交到 `langchain-ai` 仓库。Python 集成通常发布到 PyPI；JavaScript 或 TypeScript 集成发布到 npm。可先查看 [Python 集成](https://docs.langchain.com/oss/python/integrations/providers/overview) 了解常见接口和包结构，再读 [编写集成的官方英文指南](https://docs.langchain.com/oss/python/contributing/integrations-langchain)。

## 语言和 AI 辅助规范 {#language-policy}

向上游提交的议题、PR、代码评审和讨论使用英文。可以用翻译工具或 AI 帮助起草，但提交者应检查每处改动、运行相关测试，并对内容负责。不要提交未经验证的批量生成内容。
