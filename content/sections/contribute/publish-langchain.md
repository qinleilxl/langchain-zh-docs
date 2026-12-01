---
title: Publish an integration
titleZh: 发布集成
source: https://docs.langchain.com/oss/python/contributing/publish-langchain
status: translated
descriptionZh: 在 PyPI 发布软件包，并将集成登记到 LangChain 文档。
---

# 发布集成

**让社区能够找到并使用你的集成。**

> [!WARNING]
>
> **不要将新集成作为拉取请求提交到 LangChain 或 Deep Agents 仓库。**
>
> 新集成需要在自己的 GitHub 组织或账号下维护，并发布为**独立的 PyPI 软件包**（例如 `langchain-yourservice`），而不是向 [`langchain-ai/langchain`](https://github.com/langchain-ai/langchain) 仓库提交集成本身。
>
> 主仓库仅包含 LangChain 团队维护的少数第一方集成，例如 OpenAI、Anthropic 和 Ollama。

完成实现并通过测试后，即可发布软件包并登记到目录，方便社区发现。

## 发布软件包 {#publishing-your-package}

> [!NOTE]
>
> 本指南假定软件包已实现且已编写测试。如果尚未完成，请参阅[实现指南](/oss/python/contributing/implement-langchain)和[测试指南](/oss/python/contributing/standard-tests-langchain)。

本指南使用 PyPI 作为软件包注册表，也可以选择其他注册表，但操作会有所不同。

### 配置凭据 {#setup-credentials}

首先确认你有 PyPI 账号。

> [accordion] 创建 PyPI 令牌
>
> **1. 创建账号**
>
> 访问 [PyPI](https://pypi.org/)，创建账号。
>
> **2. 验证邮箱**
>
> 点击 PyPI 邮件中的链接，验证邮箱地址。
>
> **3. 启用双重身份验证**
>
> 打开账号设置，点击「Generate Recovery Codes」（生成恢复码），启用双重身份验证。生成 API 令牌前必须启用。
>
> **4. 生成令牌**
>
> 进入账号设置，[生成新的 API 令牌](https://pypi.org/manage/account/token/)。

### 构建并发布 {#build-and-publish}

<Card title="如何发布软件包" href="https://docs.astral.sh/uv/guides/package/" rich>
`uv` 提供的指南，介绍怎样构建软件包并发布到 PyPI。
</Card>

## 让用户找到集成 {#make-your-integration-discoverable}

发布后，请在 [LangChain 文档仓库](https://github.com/langchain-ai/docs/issues/new?template=06-integration-submission.yml)中提交 **Integration listing（集成登记）**议题，让软件包出现在[集成栏目](/oss/python/integrations/providers/overview)中。

维护者会评审议题并添加 `integration-run` 标签。自动流程会读取表单字段、应用下列资格规则，然后创建一个拉取请求，并标记维护者和你参加评审。表单中优先填写合作方的文档 URL。

除非维护者要求，否则不要自行创建文档拉取请求登记新集成。自动流程会关闭外部贡献者手动创建的登记请求，提示改用议题表单。

### 托管指南资格 {#eligibility-for-hosted-guides}

只要满足以下任一条件，LangChain 才会在此文档仓库托管完整的集成指南：

- 软件包在 PyPI（TypeScript 软件包在 npm）上的**每月下载量至少为 5 万**。
- 维护者把集成标记为**精选**。

如果两项均不满足，自动流程会添加**外部登记条目**，包括 YAML、下载表格和提供商卡片，并链接到你的文档，不会添加托管的 MDX 页面。

### 加入下载表格（默认方式） {#list-in-the-download-table-default}

<Card title="提交集成登记议题" href="https://github.com/langchain-ai/docs/issues/new?template=06-integration-submission.yml">
按表单固定字段填写显示名称、语言、组件、包名、文档 URL，以及简短的提供商说明（最多 160 字符）。
</Card>

自动流程会根据议题填写 [`scripts/data/integration_external_docs.yaml`](https://github.com/langchain-ai/docs/blob/main/scripts/data/integration_external_docs.yaml) 和其他目录位置。

每个条目至少需要：

- **`name`**：LangChain 类或显示名称，例如 `ChatAI21`。
- **`pypi`** 或 **`npm`**：注册表中的包名，用于显示下载量徽章。
- **`docs_url`**：名称列中的链接，优先使用合作方文档，然后是 GitHub 仓库，最后是 PyPI 或 npm 页面。

也可以在表单中注明组件支持的特定能力，例如聊天模型的 `stream` 和 `tool_calling`，以确保表格各列准确。

合并后，刷新任务会重新生成组件表格片段，你的条目会与托管集成一起显示。

> [!NOTE]
>
> 此流程**只登记元数据**。使用说明应放在你的网站或 GitHub README 上。集成包本身应在你的 GitHub 组织或账号下的独立仓库维护，并独立发布。

### 托管指南（每月 5 万次下载或获精选） {#hosted-guide-50k-or-featured}

如果软件包满足[资格条件](#eligibility-for-hosted-guides)，集成登记的自动流程可以用下面的模板生成指南页面并创建拉取请求。维护者也可能请你手动编写或修改托管页面。

根据实现的集成类型，选择对应的文档模板：

<CardGroup cols={2}>
<Card title="聊天模型" href="https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/chat/TEMPLATE.mdx">
</Card>
<Card title="工具和工具包" href="https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/tools/TEMPLATE.mdx">
</Card>
<Card title="中间件" href="https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/middleware/TEMPLATE.mdx">
</Card>
<Card title="向量存储" href="https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/vectorstores/TEMPLATE.mdx">
</Card>
</CardGroup>

> [!TIP]
>
> 如需参考现有文档，可以在[集成列表](/oss/python/integrations/providers/overview)查找与自己的集成类似的条目。
>
> 要查看官方页面的原始 Markdown，在页面右上角「Copy page」旁展开菜单，选择「View as Markdown」。

如果维护者要求手动编辑托管页，请派生 [LangChain 文档仓库](https://github.com/langchain-ai/docs)，而不是 `langchain` 主仓库。使用相应模板，并遵循[文档贡献指南](/oss/python/contributing/documentation)。

如果软件包先前已在 [`integration_external_docs.yaml`](https://github.com/langchain-ai/docs/blob/main/scripts/data/integration_external_docs.yaml) 中登记，请在同一个拉取请求中删除该 YAML 条目，防止表格中重复出现。

除非维护者明确要求，否则不要在前置元数据中设置 `featured: true`。是否列为精选由维护者决定。

> [!NOTE]
>
> 托管指南的拉取请求**只包含文档**。集成包本身应在你的 GitHub 组织或账号下的独立仓库维护，并独立发布。

> [!WARNING]
>
> 有以下情况时，我们可能拒绝集成登记议题、拉取请求，或要求修改：
>
> - 申请托管页面的软件包不符合[托管指南资格](#eligibility-for-hosted-guides)。
> - CI 检查失败。
> - 有严重语法错误或拼写错误。
> - [Mintlify 组件](/oss/python/contributing/documentation#mintlify-components)用法错误。
> - 页面缺少[前置元数据](/oss/python/contributing/documentation#page-structure)。
> - 缺少应提供的[本地化](/oss/python/contributing/documentation#localization)。
> - [代码示例](/oss/python/contributing/documentation#in-code-documentation)无法运行或有错误。
> - 不符合[质量标准](/oss/python/contributing/documentation#quality-standards)。

提交量较大，请耐心等待。自动生成拉取请求后，请参加评审。**不要为了议题或拉取请求反复标记维护者。**

> [!NOTE]
>
> 如果拉取请求包含 AI 生成的内容，必须遵守[可以怎样使用大语言模型](/oss/python/contributing/overview#acceptable-uses-of-llms)中的规范。

## 后续步骤 {#next-steps}

**恭喜！** 你的集成已发布，并列入 LangChain 社区的目录。

<Card title="联合推广" href="/oss/python/contributing/comarketing">
联系 LangChain 市场团队，了解联合推广机会。
</Card>

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/publish-langchain.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
