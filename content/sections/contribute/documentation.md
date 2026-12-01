---
title: Contributing to documentation
titleZh: 贡献文档
source: https://docs.langchain.com/oss/python/contributing/documentation
status: translated
descriptionZh: 在本地预览、修改和检查官方文档，并按贡献规范提交。
---

# 贡献文档

欢迎为 LangChain 文档作贡献，包括说明新功能、补充[集成](/oss/python/contributing/publish-langchain)，以及改进现有文档。

## 快速开始：本地开发 {#quick-start-local-development}

要在本地预览文档：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
git clone https://github.com/langchain-ai/docs.git
```

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
cd docs
```

用 [mise](https://mise.jdx.dev/getting-started.html) 安装固定版本的工具链。它从 `.mise.toml` 读取 Python、Node.js、uv、Vale 和 Mintlify CLI 的版本，并安装仓库的 Git 钩子：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mise trust && mise install
```

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make install
```

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make dev
```

这会在 `http://localhost:3000` 启动支持热重载的开发服务器。编辑 `src/` 中的文件后，会立即看到改动。

> [!TIP]
>
> **在使用 AI 编程智能体？**
>
> - 安装 [LangChain 文档 MCP 服务器](/use-these-docs)，让智能体能访问最新的文档与示例。
>
>   **连接 LangChain 文档 MCP 服务器**
>
>   请把两个 LangChain 文档 MCP 服务器接入我的编程智能体，让它可以查询最新的 LangChain、LangGraph 和 LangSmith 文档及 API 参考。
>
>   要添加的服务器：
>
>   - `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
>   - `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
>   先确认我正在使用的智能体或编辑器，例如 Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他支持 MCP 的客户端。采用[对应的配置方式](/use-these-docs)：
>
>   - Claude Code：对每个服务器使用 `claude mcp add --transport http`。默认使用项目作用域；只有要求全局访问时才使用 `--scope user`。
>   - Codex CLI：用 `codex mcp add` 分别添加两个 URL。
>   - Cursor、Deep Agents Code、VS Code 或 Antigravity：使用对应客户端要求的字段名，将两条记录合并到 MCP 配置 JSON。
>   - Claude Desktop：在「设置 → 连接器」中加入两个 URL。
>
>   不要采用自行推测的 MCP URL。配置后确认两个服务器都能列出并访问。
> - 安装 [LangChain Skills](https://github.com/langchain-ai/langchain-skills)，提高智能体在 LangChain 生态项目上的表现。然后通过官方页面右上角「Copy page」复制原始内容，交给智能体配置环境。
>
>   **安装 LangChain Skills**
>
>   为我的编程智能体安装 LangChain Skills，提升它处理 LangChain、LangGraph 和 Deep Agents 任务的表现。
>
>   使用 [LangChain Skills 仓库](https://github.com/langchain-ai/langchain-skills)的 Agent Skills 安装器：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes
>   ```
>
>   如果我要求全局安装，则使用：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes --global
>   ```
>
>   确认我在使用什么智能体或编辑器。如果使用 Claude Code 且希望通过插件安装，遵循该仓库 README 中的市场安装方式，即先执行 `/plugin marketplace add`，再执行 `/plugin install`。不要使用自行推测的技能包名或安装 URL。安装后确认智能体能找到这些技能。
> - 本仓库在 `.agents/skills/` 下自带文档编写技能，涵盖新建页面、导航位置与重定向。多数智能体可直接读取。对 Claude Code 可运行 `make skills` 创建链接。

> [!TIP]
>
> 如果本地预览遇到问题，请尝试运行 `mint update`，确认使用最新版本的 Mintlify。

> [accordion] 前置条件
>
> **推荐：** 执行 `mise trust && mise install`，一次安装所有固定版本。`.mise.toml` 是工具链版本的权威来源；安装后钩子会配置提交前与推送前钩子。
>
> **必需：**
>
> - Python 3.13 或更高版本。
> - [uv](https://docs.astral.sh/uv/) 0.9.26 或更高版本，用于管理 Python 软件包。
> - [Node.js](https://nodejs.org/en) 22.x 和 npm。Mintlify 不支持 Node 25 或更高版本。
> - [Make](https://www.gnu.org/software/make/)。
> - [Git](https://git-scm.com/)。
>
> **可选：**
>
> - [markdownlint-cli](https://github.com/igorshubovych/markdownlint-cli)，用 `npm install -g markdownlint-cli` 安装。
> - [Mintlify MDX VS Code 扩展](https://www.mintlify.com/blog/mdx-vscode-extension)。

## 编辑文档 {#edit-documentation}

> [accordion] 在 GitHub 上快速编辑
>
> 拼写问题和小修正可以直接在 GitHub 修改，无需本地配置：
>
> 1. 点击页面底部「Edit this page on GitHub」（在 GitHub 上编辑此页）。
> 2. 派生到你的个人账号。
> 3. 用 GitHub 网页编辑器修改。
> 4. 创建拉取请求。

> [!NOTE]
>
> **只编辑 `src/` 中的文件。** `build/` 目录由系统自动生成。

1. 依照[写作规范](#writing-standards)编辑 `src/` 中的文件。
2. 提交前运行[质量检查](#run-quality-checks)。
3. 创建拉取请求供评审。

> [!NOTE]
>
> 拉取请求必须关联维护者已认可方案的议题或讨论；小修正的例外见[拉取请求要求](/oss/python/contributing/overview#issues-and-pull-request-requirements)。

> [accordion] 创建可分享的预览构建（仅限 LangChain 团队）
>
> 创建或更新拉取请求时，会自动生成[预览分支及 ID](https://github.com/langchain-ai/docs/actions/workflows/create-preview-branch.yml)，并将 ID 留在拉取请求评论中。
>
> 1. 从评论中复制预览分支 ID。
> 2. 在 [Mintlify 控制台](https://dashboard.mintlify.com/langchain-5e9cc07a/langchain-5e9cc07a?section=previews)点击「Create preview deployment」。
> 3. 输入预览分支 ID，点击「Create deployment」。
> 4. 选中预览，点击「Visit」查看。
>
> 要使用最新改动重新部署，在控制台点击「Redeploy」。

### 运行质量检查 {#run-quality-checks}

提交前，确保改动通过格式与静态检查：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Check broken links and anchors
make broken-links-with-anchors

# Format code automatically
make format

# Check for linting issues
make lint

# Fix markdown issues
make lint_md_fix

# Run tests to ensure your changes don't break existing functionality
make test
```

详细信息见 README 中的[可用命令](https://github.com/langchain-ai/docs?tab=readme-ov-file#available-commands)。

> [!NOTE]
>
> CI/CD 会自动检查所有拉取请求，采用相同的静态检查和格式规则。检查失败时，拉取请求无法合并。

## 文档类型 {#documentation-types}

文档都属于下面四类之一：

<CardGroup cols={2}>
<Card title="操作指南" href="#how-to-guides">
面向已明确要完成什么任务的读者，提供实际步骤。
</Card>
<Card title="概念指南" href="#conceptual-guides">
解释概念，帮助读者深入理解。
</Card>
<Card title="参考文档" href="#reference">
API 与实现细节的技术说明。
</Card>
<Card title="教程" href="#tutorials">
通过动手实践逐步建立理解。
</Card>
</CardGroup>

> [!NOTE]
>
> 在适用的情况下，文档必须同时包含 Python 和 JavaScript/TypeScript 内容。详情见[将两种语言的内容放在同一文件](#co-locate-python-and-javascript%2Ftypescript-content)。

### 操作指南 {#how-to-guides}

操作指南面向知道自己要完成什么任务的读者，提供完成任务的步骤。[LangChain](/oss/python/langchain/overview) 和 [LangGraph](/oss/python/langgraph/overview) 栏目都有实例。

> [accordion] 特点
>
> - **面向任务**：聚焦具体任务或问题。
> - **逐步展开**：将任务拆成较小的步骤。
> - **便于动手**：提供具体示例和代码片段。

> [accordion] 建议
>
> - 注重「怎么做」，而不是「为什么」。
> - 提供具体示例与代码片段。
> - 把任务拆成较小的步骤。
> - 链接相关概念指南和参考文档。

> [accordion] 示例
>
> - [消息](/oss/python/langchain/messages)
> - [工具](/oss/python/langchain/tools)
> - [流式输出](/oss/python/langgraph/streaming)

### 概念指南 {#conceptual-guides}

概念指南在抽象层面讲解核心概念，帮助读者理解原理。

> [accordion] 特点
>
> - **重视理解**：解释为何这样设计或运作。
> - **视野更广**：比其他类型有更高层次、更广泛的视角。
> - **关注设计**：说明决策与取舍。
> - **提供背景**：使用类比和对照。

> [accordion] 建议
>
> - 注重「为什么」，而不是「怎么做」。
> - 提供使用功能时不一定需要，但有助理解的材料。
> - 可使用类比，也可引用替代方案。
> - 避免掺入过多参考文档内容。
> - 链接相关教程和操作指南。

> [accordion] 示例
>
> - [记忆](/oss/python/concepts/memory)
> - [上下文](/oss/python/concepts/context)
> - [Graph API](/oss/python/langgraph/graph-api)
> - [Functional API](/oss/python/langgraph/functional-api)

### 参考文档 {#reference}

参考文档提供详尽的底层技术信息，准确说明有哪些功能以及如何使用。

<CardGroup cols={2}>
<Card title="Python 参考文档" href="https://reference.langchain.com/python/">
</Card>
<Card title="JavaScript/TypeScript 参考文档" href="https://reference.langchain.com/javascript/">
</Card>
</CardGroup>

好的参考文档应当：

- 列出全部参数、选项和返回值。
- 覆盖全面并组织清楚，便于查找。
- 充当技术细节的权威来源。

> [accordion] 贡献参考文档
>
> [reference.langchain.com](https://reference.langchain.com/python/) 上自动生成的 API 参考在此仓库之外构建和部署。如发现缺陷、包未收录或页面损坏，请[创建参考文档议题](https://github.com/langchain-ai/docs/issues/new?template=04-reference-docs.yml)。

> [accordion] LangChain 参考文档的最佳实践
>
> - **保持一致**，遵循现有的提供商专用文档模式。
> - 既提供基础用法（代码片段），也说明常见边界情况和失败模式。
> - 指出功能是否要求特定版本。

> [accordion] 何时需要新增参考文档
>
> - 新集成符合[托管指南资格](/oss/python/contributing/publish-langchain#eligibility-for-hosted-guides)，即每月下载量达到 5 万，或由维护者选为精选。
> - 复杂配置项需要详细说明。
> - API 变化引入新参数或新行为。
> - 社区频繁询问某项功能。

### 教程 {#tutorials}

教程通常比一般指南长。它按步骤带读者完成具体实践，每一步都建立在已有进展之上，借此加深理解。教程通常位于[学习](/oss/python/learn)栏目。

> [!NOTE]
>
> 除非存在迫切需求，一般不会合并外部贡献者提交的新教程。如果你认为某个主题缺少文档，或已有文档覆盖不足，请[创建议题](https://github.com/langchain-ai/docs/issues)。

> [accordion] 特点
>
> - **实用**：用实际活动帮助理解。
> - **逐步展开**：将活动分成较小步骤。
> - **便于动手**：提供有先后顺序、能运行的代码片段。
> - **补充背景**：提供理解所需但使用功能时未必需要的背景信息。

> [accordion] 建议
>
> - 如果读者按顺序操作，代码片段应能依次正常运行。
> - 给出足够的背景。更详细的信息链接到相关概念指南及参考文档。

> [accordion] 示例
>
> - [语义搜索](/oss/python/langchain/knowledge-base)
> - [RAG 智能体](/oss/python/deepagents/rag)

## 写作规范 {#writing-standards}

> [!NOTE]
>
> [reference.langchain.com](https://reference.langchain.com/python/) 的页面规范由该站点本身的构建流程维护，不在本仓库。关于自动生成的 API 参考，请通过[参考文档议题模板](https://github.com/langchain-ai/docs/issues/new?template=04-reference-docs.yml)反馈。

### Mintlify 组件 {#mintlify-components}

使用 [Mintlify 组件](https://mintlify.com/docs/text)提升可读性：

> [tab] 提示框
>
> - `<Note>`：用于有帮助的补充说明。
> - `<Warning>`：用于重要注意事项或破坏性变更。
> - `<Tip>`：用于最佳实践及建议。
> - `<Info>`：用于中性的背景信息。
> - `<Check>`：用于确认操作成功。

> [tab] 结构
>
> - `<Steps>`：用于概括按顺序执行的流程，**不**用于很长的步骤清单或教程。
> - `<Tabs>`：用于按平台展示内容。
> - `<AccordionGroup>` 和 `<Accordion>`：用于默认可折叠的补充材料，例如完整代码示例。
> - `<CardGroup>` 和 `<Card>`：用于突出内容。

> [tab] 代码
>
> - `<CodeGroup>`：用于多个语言的示例。
> - 始终为代码块指定语言标签，例如 `python` 或 `javascript`。
> - 为代码块提供标题，例如「成功」或「错误响应」。

### Mermaid 图表 {#mermaid-diagrams}

添加 Mermaid 图时，请使用 LangChain 品牌色设置节点样式。可以复制已有图表中的 `classDef` 行，或查看 [`AGENTS.md` 的配色表](https://github.com/langchain-ai/docs/blob/main/AGENTS.md#mermaid-diagram-styling)。

| 用途 | 填充 | 边框 | 文字 |
| --- | --- | --- | --- |
| 流程 | `#E5F4FF` | `#006DDD` | `#030710` |
| 触发 | `#F6FFDB` | `#6E8900` | `#2E3900` |
| 决策 | `#FDF3FF` | `#7E65AE` | `#504B5F` |
| 输出 | `#EBD0F0` | `#885270` | `#441E33` |
| 警报 | `#F8E8E6` | `#B27D75` | `#634643` |
| 中性信息 | `#F2FAFF` | `#40668D` | `#2F4B68` |

不要使用 Tailwind 默认色、Material Design 色或不符合品牌的配色。

### 页面结构 {#page-structure}

每个文档页面都必须以 YAML 前置元数据开始：

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
title: "Clear, specific title"
sidebarTitle: "Short title for the sidebar (optional)"
---
```

### 将 Python 与 JavaScript/TypeScript 内容放在同一文件 {#co-locate-python-and-javascript/typescript-content}

只要适用，文档应同时为 Python 和 JavaScript/TypeScript 编写。使用自定义行内语法，区分仅应在某一种语言显示的部分，以及应在两种语言中显示的部分：

```mdx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
:::python
Python-specific content. In real docs, the preceding backslash (before `python`) is omitted.
:::

:::js
JavaScript/TypeScript-specific content. In real docs, the preceding backslash (before `js`) is omitted.
:::

Content for both languages (not wrapped)
```

这会生成两个文件，各对应一种语言：`/oss/python/concepts/foo.mdx` 和 `/oss/javascript/concepts/foo.mdx`。必须将生成的各个页面加入 `/src/docs.json`，它们才会出现在导航中。

> [!NOTE]
>
> 我们不希望两种语言的功能不一致成为贡献的障碍。如果某项功能仅在一种语言中可用，可以先只为该语言编写文档，等另一种语言补齐。此时请添加说明，注明另一种语言尚不支持。
>
> 如需帮助在 Python 与 JavaScript/TypeScript 之间转换内容，请在[社区 Slack](https://www.langchain.com/join-community)提问，或在拉取请求中标记维护者。

## 质量标准 {#quality-standards}

### 通用指南 {#general-guidelines}

> [accordion] 避免重复
>
> 多个页面说明同一内容，不仅难维护，还会让读者困惑。每个概念或功能只应有一个权威页面。需要提及其他指南时请加链接，不必重写一遍。

> [accordion] 多加相关链接
>
> 文档章节并非彼此孤立。用链接帮助读者了解不熟悉的话题，包括 API 参考以及概念章节。

> [accordion] 保持简洁
>
> 别处已有清楚的说明，就直接链接，除非你能提供不同角度。

### 无障碍要求 {#accessibility-requirements}

保证所有读者都能使用文档：

- 使用标题和列表组织内容，方便快速浏览。
- 使用具体、可理解的链接文字，避免「点击这里」。
- 为所有图片与图表提供有描述性的替代文字。

### 交叉引用 {#cross-referencing}

用一致的交叉引用方式衔接指南和 API 参考。

**从指南链接到 API 参考：**

使用 `@[]` 语法链接到 API 参考页面：

```mdx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
See @[`ChatAnthropic`] for all configuration options.

The @[`bind_tools`][ChatAnthropic.bind_tools] method accepts...
```

构建流程会按当前语言（Python 或 JavaScript）把语法转换为 Markdown 链接。例如，根据构建语言，`@[ChatAnthropic]` 会链接到 Python 或 JavaScript 的 API 参考页。**只有 `link_map.py` 里已登记的条目才会转换。**详见下面的说明。

> [accordion] 自动链接的原理
>
> [`handle_auto_links.py`](https://github.com/langchain-ai/docs/blob/main/pipeline/preprocessors/handle_auto_links.py) 处理 `@[]` 语法。在 [`link_map.py`](https://github.com/langchain-ai/docs/blob/main/pipeline/preprocessors/link_map.py) 查找链接键；文件中分别保存 Python 与 JavaScript 作用域的映射。
>
> **支持的格式：**
>
> | 语法 | 结果 |
> | --- | --- |
> | `@[ChatAnthropic]` | 显示文字为「ChatAnthropic」的链接。 |
> | ``@[`ChatAnthropic`]`` | 显示为代码样式 `ChatAnthropic` 的链接。 |
> | `@[text][ChatAnthropic]` | 显示文字为「text」，以 `ChatAnthropic` 为映射中的键。 |
> | `\@[ChatAnthropic]` | 转义：按字面显示 `@[ChatAnthropic]`，不生成链接。本页就是这样演示的。 |
>
> **添加新链接：**
>
> 如果没有找到链接键，构建输出时会保留原样。添加方式：
>
> 1. 打开 `pipeline/preprocessors/link_map.py`。
> 2. 在 `LINK_MAPS` 中为对应作用域（`python` 或 `js`）添加条目。
> 3. 键是 `@[key]` 或 `@[text][key]` 中的链接名称；值是相对于参考站点域名的路径。

**从 API 参考存根链接到开源文档：**

已发布的 Python API 参考中的交叉链接及深层锚点，在本仓库之外生成。如果 reference.langchain.com 指向 docs.langchain.com 的链接有误或已过时，请[创建议题](https://github.com/langchain-ai/docs/issues/new?template=04-reference-docs.yml)，并附上来源和目标 URL。

### 本地化 {#localization}

如果两个 SDK 都支持某项功能，请在同一文件中同时[说明 Python 和 JavaScript/TypeScript 用法](#co-locate-python-and-javascript%2Ftypescript-content)。如果目前仅支持其中一种语言，请确保功能说明及相关引用只在该语言显示。

### 代码中的文档 {#in-code-documentation}

代码示例应正确，并尽量做到可直接复制运行；创建拉取请求前**必须测试**。明确标记不可运行的代码，例如伪代码或仅用于说明的片段。

## 获取帮助 {#get-help}

我们希望开发者能尽可能简单地配置环境。如果遇到困难，请在[社区 Slack](https://www.langchain.com/join-community)提问，或在[论坛](https://forum.langchain.com/)发帖。内部团队成员可在 Slack 的 [#documentation](https://langchain.slack.com/archives/C04GWPE38LV) 频道联系。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/documentation.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
