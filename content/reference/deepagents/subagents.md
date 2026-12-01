---
source: https://reference.langchain.com/python/deepagents/subagents
title: 子智能体
kind: module
descriptionZh: 将任务委派给专业子智能体，隔离上下文。
status: translated
version: 0.7.38
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

## 概览 {#section-overview}

Deep Agents 可以把任务委派给专门的子智能体。这既提供上下文隔离，也有利于集中处理复杂的子任务。

使用方式和最佳实践见[子智能体指南](https://docs.langchain.com/oss/python/deepagents/subagents)。

## 类 {#section-classes}

- [`SubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent)：声明式子智能体的配置。默认使用隔离模式，只传入委派任务的描述；设为 `mode="fork"` 后延续父智能体的对话。
- [`CompiledSubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent)：预编译子智能体的配置。`runnable` 的状态架构必须包含 `messages` 键，子智能体才能向主智能体返回结果。
