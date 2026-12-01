---
title: "Connect Managed Deep Agents to channels"
titleZh: "将 Managed Deep Agents 接入消息渠道"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-channels"
descriptionZh: "将 Managed Deep Agents 连接到能启动运行并接收回复的外部消息服务。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 将 Managed Deep Agents 接入消息渠道

> 将 Managed Deep Agents 连接到能启动运行并接收回复的外部消息服务。

消息渠道可以让外部消息服务使用托管智能体。服务收到的消息可以启动智能体运行，最终回复也通过同一个服务发回。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 项目结构 {#project-structure}

消息渠道声明位于项目的 `channels/` 目录中：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  channels/
    slack.py
```

## 消息渠道的工作原理 {#understand-channels}

一个消息渠道整合了外部消息集成的三个部分：

* **入站事件**：验证并规范化提供商事件，然后启动一次智能体运行。
* **出站消息**：将智能体回复发回原始会话。
* **资源配置**：创建并配置提供商端的资源，把消息服务与已部署的智能体连接起来。

在 Managed Deep Agents 中，消息渠道连接已部署的智能体和消息服务提供商。

托管运行时负责管理渠道的生命周期：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
flowchart LR
    Provider["Messaging provider"] --> Verify["Verify and normalize event"]
    Verify --> Thread["Resolve identity and thread"]
    Thread --> Run["Run agent"]
    Run --> Reply["Post response"]
    Reply --> Provider

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900;
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710;
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33;
    class Provider trigger;
    class Verify,Thread,Run process;
    class Reply output;
```

提供商适配器决定接收哪些事件、如何把提供商的会话映射到 Managed Deep Agents 线程，以及如何送达回复。消息渠道声明提供了适用于该提供商的配置项。

### 向正在运行的智能体发送消息 {#send-messages-to-a-running-agent}

运行控制功能允许用户向进行中的运行补充消息。当智能体仍在该线程执行任务时，同一用户发来的消息会在下一次模型调用时被加入当前运行，不会启动新的运行。

> [!NOTE]
>
> 运行控制处于测试阶段，需要 `managed-deepagents` 0.10.2 或更高版本。

## 在项目中声明消息渠道 {#declare-channels-in-a-project}

在 `channels/` 下，为每个消息渠道使用一个单独的模块。

每个文件导出模块级变量 `channel`。

文件名成为配置的渠道名称，用于在部署中识别该渠道。

不要将声明文件命名为 `channels/channel.py`。

渠道名称在同一项目中必须唯一。

调用提供商的工厂函数来创建声明。

例如，用 `channels.slack()` 创建 Slack 渠道。

声明、应用配置以及部署步骤见对应的提供商指南。

## 区分渠道和连接器 {#distinguish-channels-from-connectors}

消息渠道接收消息、启动智能体运行并送达回复。[MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)为智能体提供远程 MCP 服务器上的工具。项目可以只用其中一种，也可以同时使用两种。

## 支持的消息渠道 {#supported-channels}

<CardGroup cols={2}>
<Card title="Slack" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md" icon="brand-slack" rich>
从 Slack 中的提及、私信和线程回复启动运行。
</Card>
<Card title="自定义（HTTP）" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-http.md" icon="webhook" rich>
从任何能发送 JSON Webhook 的服务启动运行。
</Card>
</CardGroup>

HTTP 适配器也可以放在由社区维护的软件包中。要发布可复用的提供商代码，让用户能在自己的渠道声明中导入，请参阅[将渠道适配器打包分享](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-http.md#share-a-channel-adapter-as-a-package)。

## 另请参阅 {#see-also}

* [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)：验证调用者身份，并将渠道触发的运行限定在识别出的用户范围内。
* [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)：通过已配置的渠道送达定时运行结果。
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)：部署项目更改并配置密钥。
* [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md)：查看项目中关于渠道文件的约定。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-channels.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
