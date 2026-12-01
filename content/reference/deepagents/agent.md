---
source: https://reference.langchain.com/python/deepagents/agent
title: 智能体
kind: module
descriptionZh: Deep Agents 的创建入口及同步子智能体配置。
status: translated
version: 0.7.38
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

## 概览 {#section-overview}

[`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 是创建 Deep Agent 的主要入口。

有关构建智能体的教程和指南，请参阅 [Deep Agents 文档](https://docs.langchain.com/oss/python/deepagents/overview)。

## 类 {#section-classes}

- [`SubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent)：声明式子智能体的配置。默认使用隔离模式，只传入委派任务的描述；设为 `mode="fork"` 后延续父智能体的对话。
- [`CompiledSubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent)：预编译子智能体的配置。`runnable` 的状态架构必须包含 `messages` 键，子智能体才能向主智能体返回结果。

## 函数 {#section-functions}

- [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent)：创建 Deep Agent，默认提供文件操作、命令执行入口和子智能体委派功能；命令执行须有后端支持。
