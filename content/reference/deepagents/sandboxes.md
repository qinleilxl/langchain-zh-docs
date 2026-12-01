---
source: https://reference.langchain.com/python/deepagents/sandboxes
title: 沙箱
kind: module
descriptionZh: 为命令和代码执行提供隔离环境。
status: translated
version: 0.7.38
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

## 概览 {#section-overview}

沙箱为 Deep Agents 提供隔离的运行环境，用于安全地运行 Shell 命令、执行代码或与外部系统交互。

部署注意事项和使用方式见[后端指南](https://docs.langchain.com/oss/python/deepagents/backends)。

## 类 {#section-classes}

- [`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox)：以 `execute()` 为核心抽象方法的沙箱基类，给协议方法提供默认实现。列目录、grep 和 glob 等操作调用 Shell。
- [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)：在 `BackendProtocol` 上增加 Shell 执行能力，用于容器、虚拟机和远程主机等隔离环境。提供 `execute()` 和 `aexecute()`。
- [`SandboxProvider`](https://reference.langchain.com/python/deepagents-code/integrations/sandbox_provider/SandboxProvider)：创建和删除沙箱后端的接口。
