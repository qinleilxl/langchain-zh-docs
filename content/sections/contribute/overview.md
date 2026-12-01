---
title: Contributing
titleZh: 参与贡献
source: https://docs.langchain.com/oss/python/contributing/overview
status: translated
descriptionZh: 向 LangChain、LangGraph 和 Deep Agents 报告错误、提出建议，或贡献文档、代码和集成。
---

# 参与贡献

**欢迎！感谢你有兴趣参与贡献。**

LangChain 帮助建立了规模最大的生成式 AI 开发者社区，我们一直欢迎新的贡献者。无论是修复错误、添加功能、改进文档还是提供反馈，你的参与都能让 LangChain 和 LangGraph 变得更好。🦜❤️

## 贡献方式 {#ways-to-contribute}

> [accordion] 报告错误
>
> 发现了错误？请按以下步骤帮助我们修复。
>
> <Steps>
> <Step title="搜索">
>
> 先在对应仓库的 GitHub Issues 中确认是否已经有人报告。
>
> <CardGroup cols={3}>
> <Card title="LangChain" href="https://github.com/langchain-ai/langchain/issues" icon="link">
> 议题
> </Card>
> <Card title="LangGraph" href="https://github.com/langchain-ai/langgraph/issues" icon="topology-ring">
> 议题
> </Card>
> <Card title="Deep Agents" href="https://github.com/langchain-ai/deepagents/issues" icon="robot">
> 议题
> </Card>
> </CardGroup>
>
> </Step>
> <Step title="创建议题">
>
> 如果没有对应议题，请新建一条，遵循议题模板并提供[最小可复现示例](https://stackoverflow.com/help/minimal-reproducible-example)。创建后可添加相关标签。如果维护者无法复现问题，通常很难及时解决。
>
> </Step>
> <Step title="等待">
>
> 维护者会筛选议题，也可能要求补充信息。议题很多，请耐心等待，没有新信息时请不要顶帖。
>
> </Step>
> </Steps>
>
> 尽量每条议题只讨论一个问题。如果两个议题彼此相关，或一个议题阻塞了另一个，请[把它们链接起来](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue#linking-a-pull-request-to-an-issue-using-a-keyword)，而不是合并到一起。例如：
>
> ```text
> This issue is blocked by #123 and related to #456.
> ```

> [accordion] 建议新功能
>
> 有新功能或改进建议？
>
> <Steps>
> <Step title="搜索">
>
> 在对应仓库中搜索是否已有相同的功能建议。
>
> <CardGroup cols={3}>
> <Card title="LangChain" href="https://github.com/langchain-ai/langchain/issues?q=state%3Aopen%20label%3A%22feature%20request%22" icon="link">
> 议题
> </Card>
> <Card title="LangGraph" href="https://github.com/langchain-ai/langgraph/issues?q=state%3Aopen%20label%3Aenhancement" icon="topology-ring">
> 议题
> </Card>
> <Card title="Deep Agents" href="https://github.com/langchain-ai/deepagents/issues?q=is%3Aissue%20state%3Aopen%20label%3Afeature" icon="robot">
> 议题
> </Card>
> </CardGroup>
>
> </Step>
> <Step title="讨论">
>
> 如果没有类似建议，请在[相关板块](https://forum.langchain.com/c/oss-product-help-lc-and-lg/16)发起讨论，听取维护者和社区的反馈。
>
> </Step>
> <Step title="描述">
>
> 说明使用场景以及这项功能对其他人的价值。如有可能，提供适用的示例或原型，并列出应该通过的测试用例。
>
> </Step>
> </Steps>

> [accordion] 改进文档
>
> 欢迎改进文档！我们希望文档清晰、全面，你的视角能带来很大帮助。
>
> <Card title="如何修改文档" href="/oss/python/contributing/documentation">
> 指南
> </Card>

> [accordion] 贡献代码
>
> 用户群体很大，小团队很难照顾到所有功能请求和错误。欢迎有能力、有时间的开发者来帮忙。
>
> <Card title="如何提交第一个拉取请求" href="/oss/python/contributing/code">
> 指南
> </Card>
>
> 如果开始处理某条议题，请把它分配给自己，或者请维护者分配给你，避免重复劳动。
>
> 如果在找可以贡献的议题，请查看各仓库中带有「help wanted」标签的议题。
>
> <CardGroup cols={3}>
> <Card title="LangChain" href="https://github.com/langchain-ai/langchain/labels?q=help+wanted" icon="link">
> 标签
> </Card>
> <Card title="LangGraph" href="https://github.com/langchain-ai/langgraph/labels?q=help+wanted" icon="topology-ring">
> 标签
> </Card>
> <Card title="Deep Agents" href="https://github.com/langchain-ai/deepagents/labels?q=help+wanted" icon="robot">
> 标签
> </Card>
> </CardGroup>

> [accordion] 构建新集成
>
> 任何人都可以构建并发布自己的 LangChain 集成包。新的集成不通过拉取请求加入 `langchain-ai` 仓库，需要在 PyPI 或 npm 上独立发布。
>
> <CardGroup cols={2}>
> <Card title="LangChain" href="/oss/python/contributing/integrations-langchain">
> 构建 LangChain 集成的指南
> </Card>
> <Card title="Deep Agents 沙箱" href="/oss/python/contributing/integrations-langchain">
> 构建沙箱集成的指南
> </Card>
> </CardGroup>

## 议题与拉取请求要求 {#issues-and-pull-request-requirements}

拼写错误与小修正可直接通过拉取请求提交，无需先创建议题、取得维护者认可或被分配议题。

> [!WARNING]
>
> **较大的改动，例如新增教程、指南或概念页面，必须先关联议题并获得维护者认可，再创建拉取请求。** 请等到维护者认可你的方案，并把议题分配给你。过早创建的拉取请求可能会被自动关闭，分配之前不会评审。

每个拉取请求都应该体现实际投入和对上下文的理解。**如果提交拉取请求所需的努力比维护者评审所需的努力还少，就不应该提交。** 草率提交的贡献，无论使用何种方式产生，往往在相关性、准确度或质量上不合要求。批量自动生成的贡献会挤占维护者的精力。

> [!WARNING]
>
> **我们优先处理由实际使用引发的问题。** 议题是为了分配维护者的精力，不是要罗列每一个可以静态发现的缺陷。如果通过 AI 等工具扫描代码发现问题，请先亲自确认，并使用 LangChain 的公开 API 在实际场景中复现。维护者认为问题未经验证时，可能不经评审就关闭议题，提交账号也可能被封禁。

外部拉取请求必须符合以下要求：

- 较大的改动须先由维护者在议题中认可方案并分配给你，再创建拉取请求并关联议题；拼写修正等小改动不受此限。
- 填写该仓库的拉取请求模板。
- 全新功能或会改变行为的错误修复，应包括 `## Release note`，用可直接纳入发行说明的文字写清用户可见的变化。

如果不满足要求，维护者有权在不说明理由的情况下关闭拉取请求。**我们会关闭看起来是草率提交或垃圾内容的拉取请求和议题。**

## 语言规范 {#language-policy}

议题、拉取请求、代码评审和讨论均须使用英语，以便不同地区的贡献者都能阅读并搜索。

英语不是你的母语也不必担心。清楚表达比语法完美更重要，欢迎使用翻译工具。

## 可以怎样使用大语言模型 {#acceptable-uses-of-llms}

你可以用 AI 助手帮助起草或修改贡献，但必须**逐项核验**：运行并测试代码，对照代码库和提供商官方文档核实事实，确认结果符合仓库风格。不要批量提交未经审阅的生成内容。无论是怎样写成的，看起来草率或像垃圾内容的拉取请求都会被关闭。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/overview.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
