---
source: https://reference.langchain.com/python/deepagents/middleware
title: 中间件
kind: module
descriptionZh: 查看 Deep Agents 的可组合中间件。
status: translated
version: 0.7.38
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

## 概览 {#section-overview}

Deep Agents 采用模块化的中间件架构，各项核心能力分别由可组合的中间件实现。你可以添加、移除或修改中间件，调整智能体的行为。

架构细节和自定义方式见[中间件指南](https://docs.langchain.com/oss/python/deepagents/middleware)。

## 类 {#section-classes}

- [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)：为智能体提供文件操作和可选的命令执行工具，包括 `ls`、`read_file`、`write_file`、`edit_file`、`glob` 和 `grep`。
- [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)：向智能体提供 `task` 工具，以调用子智能体处理复杂任务。
- [`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware)：从配置的 `AGENTS.md` 来源加载记忆，支持合并多个来源，并将内容注入系统提示词。
- [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware)：从后端加载技能并在系统提示词中按需披露：先给出元数据，再读取完整内容。

## 常量 {#section-constants}

- [`SummarizationMiddleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationMiddleware)：`_DeepAgentsSummarizationMiddleware` 的公开别名。外部调用方应使用此名称导入和引用。
