---
title: Contributing to code
titleZh: 贡献代码
source: https://docs.langchain.com/oss/python/contributing/code
status: translated
descriptionZh: 了解贡献代码所需的开发环境、测试、兼容性要求与拉取请求流程。
---

# 贡献代码

欢迎贡献代码！无论是修复错误、添加功能还是改进性能，都可以为众多开发者带来更好的使用体验。

## 开始贡献 {#getting-started}

如果在寻找可以参与的工作，先查看各仓库中带「help wanted」标签的议题。

<CardGroup cols={3}>
<Card title="LangChain" href="https://github.com/langchain-ai/langchain/labels?q=help+wanted">
标签
</Card>
<Card title="LangGraph" href="https://github.com/langchain-ai/langgraph/labels?q=help+wanted">
标签
</Card>
<Card title="Deep Agents" href="https://github.com/langchain-ai/deepagents/labels?q=help+wanted">
标签
</Card>
</CardGroup>

> [!NOTE]
>
> 提交较大的**新功能或重构**前，请先创建议题或在[论坛](https://forum.langchain.com/)发帖讨论，以确保符合项目目标并避免重复工作。

### 快速修复：提交错误修正 {#quick-fix-submit-a-bugfix}

如果只是简单修复，可以直接按以下步骤开始。

**1. 复现问题**

在克隆仓库前，确保能稳定复现错误。这样既能确认问题，也有助于确定修复起点。维护者和其他贡献者应该能够根据你的描述复现，不必额外设置或修改。

**2. 派生仓库**

把 [LangChain](https://github.com/langchain-ai/langchain)、[LangGraph](https://github.com/langchain-ai/langgraph) 或 [Deep Agents](https://github.com/langchain-ai/deepagents) 仓库派生到个人 GitHub 账号。如果派生到组织账号，维护者不能直接修改，可能显著延迟合并。

**3. 克隆并配置**

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
git clone https://github.com/your-username/name-of-forked-repo.git

# For instance, for LangChain:
git clone https://github.com/parrot123/langchain.git
```

> [!WARNING]
>
> LangChain Python 是**单体仓库**，仓库根目录没有 `pyproject.toml`。各个软件包在 `libs/` 下分别有自己的配置，例如 `libs/core/`、`libs/langchain/` 与 `libs/partners/openai/`。运行 `uv` 命令前，必须先 `cd` 到对应包目录。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Navigate into the package you want to work on, then install dependencies
cd libs/core          # or libs/langchain, libs/partners/openai, etc.
uv sync --all-groups

# or, to install a specific group only:
uv sync --group test
```

尚未安装 [`uv`](https://docs.astral.sh/uv/)时，请先安装。软件包及其目录见[仓库结构](#repository-structure)。

**4. 创建分支**

为这项修复新建分支，使改动组织清楚，便于之后提交拉取请求。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
git checkout -b your-username/short-bugfix-name
```

**5. 编写会失败的测试**

添加没有修复时会失败的[单元测试](#test-writing-guidelines)，以确定问题已经解决，并防止回归。

**6. 改动代码**

遵循[代码质量标准](#code-quality-standards)，只做解决问题所需的**最小改动**。强烈建议编码前在议题留言，例如：

> 「我想处理这个问题，计划采用［简述你的方案］，是否符合维护者的预期？」

简单留言可以及早发现方向不合适，减少返工。

**7. 验证修正**

确保测试通过，没有引入回归。提交拉取请求前，在本地运行所有测试。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make format
make lint
make test

# For bugfixes involving integrations, also run:
make integration_tests
# (You may need to set up API testing credentials)
```

**8. 记录改动**

如果行为有变化，更新文档字符串、行内注释，或两者。

**9. 提交拉取请求**

按模板填写。适用时，用[自动关闭关键词](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue#linking-a-pull-request-to-an-issue-using-a-keyword)引用修复的议题，例如 `Fixes #ISSUE_NUMBER`，使议题在合并后自动关闭。

### 完整开发配置 {#full-development-setup}

如果要长期开发或提交较大的改动：

1. 阅读适用于功能、错误修复与集成的[贡献指南](#contribution-guidelines)。
2. 按下文说明配置[开发环境](#development-environment)。
3. 了解[仓库结构](#repository-structure)和软件包组织。
4. 熟悉[开发流程](#development-workflow)，包括测试和静态检查。

***

## 贡献指南 {#contribution-guidelines}

开始前，先想一想为什么要为 LangChain 项目作贡献。如果只是想给简历添一项「首次贡献」，或想快速取得一个成果，训练营或在线教程可能更适合。

贡献开源需要时间和精力，也能帮助你成为更好的开发者、学会新技能。实际过程可能比上课更难、更慢。如果愿意花时间把事情做好，贡献开源很有价值。

### 向后兼容性 {#backwards-compatibility}

> [!WARNING]
>
> 除了关键安全修复，不允许对公开 API 作破坏性更改。主要版本发布规则见[版本管理政策](/oss/python/versioning)。

保持兼容的方法：

> [accordion] 稳定接口
>
> **始终保留**：
>
> - 函数签名和参数名。
> - 类接口和方法名。
> - 返回值的结构与类型。
> - 公开 API 的导入路径。

> [accordion] 可安全进行的改动
>
> **可接受的改动**：
>
> - 添加可选参数。
> - 为类添加新方法。
> - 在不改变行为的前提下提升性能。
> - 增加模块或函数。

> [accordion] 改动之前
>
> - **是否会破坏现有用户代码？**
> - 确认目标接口是不是公开的。
> - 如适用，检查它是否由 `__init__.py` 导出。
> - 检查测试中是否已有用法。

### 新功能 {#new-features}

新功能的门槛较高。如果没有既有议题证明某个核心抽象确有迫切需求，通常不接受外部贡献者新增这类抽象。基础设施和依赖的改动同样适用。

新功能通常须满足以下要求。

**1. 讨论设计**

创建议题，描述：

- 要解决的问题。
- 建议的 API 设计。
- 预期使用方式。

**2. 实现**

- 遵循已有代码模式。
- 提供完备的测试和文档。
- 考虑安全影响。

**3. 考虑与现有功能的衔接**

- 如何与现有功能配合？
- 是否会影响性能？
- 是否引入新依赖？

可能导致安全漏洞或相关问题报告的功能不会被接受。

### 安全指南 {#security-guidelines}

> [!WARNING]
>
> 安全至关重要。不要引入漏洞或不安全的做法。

安全检查清单：

> [accordion] 验证输入
>
> - 验证并清理所有用户输入。
> - 正确转义模板和查询中的数据。
> - 不要在用户数据上使用 `eval()`、`exec()` 或 `pickle`，以免出现任意代码执行漏洞。

> [accordion] 处理错误
>
> - 使用明确的异常类型。
> - 不要在错误消息中暴露敏感信息。
> - 确保正确清理资源。

> [accordion] 管理依赖
>
> - 避免添加必需依赖。
> - 将可选依赖保持在最小范围。
> - 审查第三方软件包的安全问题。

***

## 开发环境 {#development-environment}

> [!TIP]
>
> **在使用 AI 编程智能体？**
>
> - 安装 [LangChain 文档 MCP 服务器](/use-these-docs)，让编程智能体能查询最新的文档和示例。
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
>   - Claude Desktop：在「设置 → 连接器」里加入两个 URL。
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

Python 项目用 [`uv`](https://docs.astral.sh/uv/getting-started/installation/) 管理依赖。请确认已经安装最新版。

> [!NOTE]
>
> 我们尽量让各 Python 包的配置流程一致。在包目录中运行：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv sync --all-groups
> make test  # Verify unit tests pass before starting development
> ```

读完[贡献指南](#contribution-guidelines)后，在下方[仓库结构](#repository-structure)查找要修改的组件所在的包目录。

***

## 仓库结构 {#repository-structure}

> [tab] LangChain
>
> LangChain 是包含多个软件包的单体仓库。
>
> > [accordion] 核心软件包
> >
> > - **[`langchain`](https://github.com/langchain-ai/langchain/tree/master/libs/langchain#readme)**（`libs/langchain/`）：主软件包，包含链、智能体和检索逻辑。
> > - **[`langchain-core`](https://github.com/langchain-ai/langchain/tree/master/libs/core#readme)**（`libs/core/`）：基础接口与核心抽象。
>
> > [accordion] 合作方软件包
> >
> > `libs/partners/` 下是面向某个集成的独立版本软件包，例如：
> >
> > - **[`langchain-openai`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/openai#readme)**：[OpenAI](/oss/python/integrations/providers/openai) 集成。
> > - **[`langchain-anthropic`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/anthropic#readme)**：[Anthropic](/oss/python/integrations/providers/anthropic) 集成。
> > - **[`langchain-google-genai`](https://github.com/langchain-ai/langchain-google/)**：[Google Generative AI](/oss/python/integrations/chat/google_generative_ai) 集成。
> >
> > 很多合作方软件包位于外部仓库，见[集成列表](/oss/python/integrations/providers/overview)。
>
> > [accordion] 辅助软件包
> >
> > - **[`langchain-text-splitters`](https://github.com/langchain-ai/langchain/tree/master/libs/text-splitters#readme)**：文本切分工具。
> > - **[`langchain-standard-tests`](https://github.com/langchain-ai/langchain/tree/master/libs/standard-tests#readme)**：集成的标准测试套件。

> [tab] LangGraph
>
> LangGraph 是包含多个 Python 包的单体仓库。
>
> > [accordion] 核心软件包
> >
> > - **[`langgraph`](https://github.com/langchain-ai/langgraph/tree/main/libs/langgraph#readme)**（`libs/langgraph/`）：构建有状态、多参与方智能体的核心框架。
> > - **[`langgraph-prebuilt`](https://github.com/langchain-ai/langgraph/tree/main/libs/prebuilt#readme)**（`libs/prebuilt/`）：创建与运行智能体和工具的高层 API。
>
> > [accordion] 检查点软件包
> >
> > - **[`langgraph-checkpoint`](https://github.com/langchain-ai/langgraph/tree/main/libs/checkpoint#readme)**（`libs/checkpoint/`）：检查点存储器的基础接口。
> > - **[`langgraph-checkpoint-postgres`](https://github.com/langchain-ai/langgraph/tree/main/libs/checkpoint-postgres#readme)**（`libs/checkpoint-postgres/`）：Postgres 实现。
> > - **[`langgraph-checkpoint-sqlite`](https://github.com/langchain-ai/langgraph/tree/main/libs/checkpoint-sqlite#readme)**（`libs/checkpoint-sqlite/`）：SQLite 实现。
>
> > [accordion] SDK 与 CLI
> >
> > - **[`langgraph-sdk`](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-py#readme)**（`libs/sdk-py/`）：Agent Server API 的 Python SDK。
> > - **[`langgraph-cli`](https://github.com/langchain-ai/langgraph/tree/main/libs/cli#readme)**（`libs/cli/`）：官方命令行界面。

> [tab] Deep Agents
>
> Deep Agents 是包含多个 Python 包的单体仓库。
>
> > [accordion] 核心软件包
> >
> > - **[`deepagents`](https://github.com/langchain-ai/deepagents/tree/main/libs/deepagents#readme)**（`libs/deepagents/`）：构建具有规划、文件系统与子智能体能力的深度智能体的核心框架。
> > - **[`deepagents-code`](https://github.com/langchain-ai/deepagents/tree/main/libs/code#readme)**（`libs/code/`）：Deep Agents Code 的交互式终端界面，支持恢复会话、网页搜索与沙箱。
> > - **[`deepagents-cli`](https://github.com/langchain-ai/deepagents/tree/main/libs/code)**（`libs/cli/`）：用于将智能体部署到 LangSmith Agent Server 的工具，包括 `deepagents deploy`、`deepagents init`、`deepagents dev`。
>
> > [accordion] 集成软件包
> >
> > - **[`deepagents-evals`](https://github.com/langchain-ai/deepagents/tree/main/libs/evals#readme)**（`libs/evals/`）：带 LangSmith 跟踪的评估套件和 Harbor 集成。
> > - **[`deepagents-acp`](https://github.com/langchain-ai/deepagents/tree/main/libs/acp#readme)**（`libs/acp/`）：Agent Client Protocol 集成。

***

## 开发流程 {#development-workflow}

### 提交前钩子 {#pre-commit-hooks}

[LangChain](https://github.com/langchain-ai/langchain) 和 [Deep Agents](https://github.com/langchain-ai/deepagents) 仓库提供 [pre-commit](https://pre-commit.com/) 钩子，在每次提交前自动执行格式化、静态检查与验证。从仓库根目录安装：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install pre-commit  # or: uv tool install pre-commit
pre-commit install
```

钩子会：

- 禁止直接提交到受保护分支。
- 验证 YAML 与 TOML 语法。
- 修复行尾空格和文件末尾格式。
- 统一智能引号与非标准空格。
- 对每个包执行 `make format` 和 `make lint`。

### 运行测试 {#running-tests}

> [!NOTE]
>
> 下列路径均相对于所处理的软件包。

尽量优先使用单元测试。每个拉取请求都会运行单元测试，所以它们应快速、可靠。集成测试定期运行，需要较多配置，应留给确认与外部服务衔接的场景。

#### 单元测试 {#unit-tests}

**目录**：`tests/unit_tests/`。

单元测试覆盖不依赖外部 API 的独立逻辑。如果添加新逻辑，应添加单元测试，检查前处理、后处理并模拟外部依赖。

**要求：**

- 不允许联网。
- 覆盖所有代码路径，包括边界条件。
- 模拟外部依赖。

运行单元测试：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make test

# Or directly:
uv run --group test pytest tests/unit_tests

# To run a specific test:
TEST_FILE=tests/unit_tests/test_imports.py make test
```

#### 集成测试 {#integration-tests}

**目录**：`tests/integration_tests/`。

集成测试涵盖必须调用外部 API 的逻辑，通常是与其他服务的集成。测试需要访问外部服务或提供商 API，可能会产生费用，因此默认不运行。

并非每项改动都需要集成测试，但评审流程可能要求另行编写与运行。

**要求：**

- 测试与外部服务的实际集成。
- 从环境变量获取 API 密钥。
- 凭据不可用时正常跳过。

运行集成测试：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make integration_tests

# Or directly:
uv run --group test --group test_integration pytest --retries 3 --retry-delay 1 tests/integration_tests

# To run a specific test:
TEST_FILE=tests/integration_tests/test_openai.py make integration_tests
```

### 代码质量标准 {#code-quality-standards}

贡献应满足以下质量要求：

> [tab] 类型标注
>
> **要求**：为所有函数提供完整的类型标注。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> def process_documents(
>     docs: list[Document],
>     processor: DocumentProcessor,
>     *,
>     batch_size: int = 100
> ) -> ProcessingResult:
>     """Process documents in batches.
>
>     Args:
>         docs: List of documents to process.
>         processor: Document processing instance.
>         batch_size: Number of documents per batch.
>
>     Returns:
>         Processing results with success/failure counts.
>     """
> ```

> [tab] 文档
>
> **要求**：所有公开函数使用 [Google 风格文档字符串](https://google.github.io/styleguide/pyguide.html)。
>
> **原则**：文档字符串解释「是什么」，本站文档解释「怎样做」和「为什么」。
>
> | 内容类型 | 位置 | 用途 |
> | --- | --- | --- |
> | 参数类型 | 签名 | 自动生成到 API 参考 |
> | 参数说明 | 文档字符串 | 自动生成到 API 参考 |
> | 返回类型与异常 | 文档字符串 | API 参考 |
> | 最小使用示例 | 文档字符串 | 展示基本实例化方式 |
> | 功能教程 | 本站 | 详细步骤 |
> | 端到端示例 | 本站 | 真实场景用法 |
> | 概念说明 | 本站 | 解释背景与概念 |
>
> **文档字符串应包含：**
>
> 1. 一句话概括类或函数的作用。
> 2. 链接到本站的教程、指南和用法。
> 3. 参数的类型和说明。
> 4. 返回值说明。
> 5. 可能抛出的异常。
> 6. 如有需要，一个展示基本实例化或使用方法的最小示例。
>
> > [accordion] 好的文档字符串示例
> >
> > ````python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > class ChatAnthropic(BaseChatModel):
> >     """Interface to Claude chat models.
> >
> >     See the [usage guide](https://docs.langchain.com/oss/python/integrations/chat/anthropic)
> >     for tutorials, feature walkthroughs, and examples.
> >
> >     Args:
> >         model: Model identifier (e.g., `'claude-sonnet-4-6'`).
> >         temperature: Sampling temperature between `0` and `1`.
> >         max_tokens: Maximum number of tokens to generate.
> >         api_key: Anthropic API key.
> >
> >             If not provided, reads from the `ANTHROPIC_API_KEY`
> >             environment variable.
> >         timeout: Request timeout in seconds.
> >         max_retries: Maximum number of retries for failed requests.
> >
> >     Returns:
> >         A chat model instance that can be invoked with messages.
> >
> >     Raises:
> >         ValueError: If the model identifier is not recognized.
> >         AuthenticationError: If the API key is invalid.
> >
> >     Example:
> >         ```python
> >         from langchain_anthropic import ChatAnthropic
> >
> >         model = ChatAnthropic(model="claude-sonnet-4-6")
> >         response = model.invoke("Hello!")
> >         ```
> >     """
> > ````
>
> > [accordion] 不应写进文档字符串的内容
> >
> > 避免在文档字符串中重复已有信息：
> >
> > - **参数类型**：签名里已经注明，会自动生成到 API 参考。
> > - **功能教程**：不要写详尽步骤；改为链接到本站：
> >
> >   ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> >   """
> >   ...
> >
> >   See the [extended thinking guide](https://docs.langchain.com/oss/integrations/chat/anthropic#extended-thinking)
> >   for configuration options.
> >   """
> >   ```
> >
> > - **多个示例版本**：提供一个最小示例，再链接到完整指南：
> >
> >   ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> >   """
> >   Example:
> >       \`\`\`python
> >       message = HumanMessage(content=[
> >           {"type": "image", "url": "https://example.com/image.jpg"}
> >       ])
> >       \`\`\`
> >
> >   See the [multimodal guide](https://docs.langchain.com/oss/integrations/chat/anthropic#multimodal)
> >   for all supported input formats.
> >   """
> >   ```
> >
> > - **概念说明**：只列出事实性的参数说明；深层背景请链接到文档。
> > - **MkDocs 专用语法**：文档字符串中不应使用 `???+`、折叠面板或选项卡，因为 IDE 不会渲染。

> [tab] 代码风格
>
> **自动化**：用 [`ruff`](https://docs.astral.sh/ruff/) 进行格式化与静态检查。
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> make format  # Apply formatting
> make lint    # Check style and types
> ```
>
> **标准**：
>
> - 使用能说明用途的变量名。
> - 拆分复杂函数，尽量控制在 20 行以内。
> - 遵循代码库已有的模式。

### 依赖 {#dependencies}

LangChain 软件包区分**必需依赖**和**可选依赖**，使软件包保持轻量，降低用户安装开销。

> [tab] 可选依赖
>
> 几乎所有新依赖都应设为可选。以下情况适合使用可选依赖：
>
> - 只有特定集成或功能使用它。
> - 即便不安装它，软件包也能满足用户的实际需求。
> - 该依赖较大，或包含很多传递依赖。
>
> **要求：**
>
> - 没有安装依赖的用户也必须能**导入**代码，且不会造成任何副作用，包括警告、错误或异常。
> - 不修改 `pyproject.toml` 或 `uv.lock`。
>
> **添加可选依赖：**
>
> 1. 将依赖放到适当的测试依赖文件，例如 `extended_testing_deps.txt`。
> 2. 添加至少会尝试导入新代码的单元测试。最好用轻量的 fixture 测试代码逻辑。
> 3. 给所有需要此依赖的单元测试加上 `@pytest.mark.requires("package_name")` 装饰器。

> [tab] 必需依赖
>
> 用户安装软件包时会自动安装必需依赖。仅在下列情况下使用：
>
> - 没有此依赖，软件包从根本上无法工作。
> - 依赖较小，几乎没有传递依赖。
> - 没有合理方法让该功能变为可选。
>
> > [!WARNING]
> >
> > 添加必需依赖会增加所有用户的安装耗时，并引入潜在的版本冲突。维护者会严格审查。
>
> **添加必需依赖：**
>
> 1. 创建议题或讨论，解释为什么它必须是必需依赖。
> 2. 在 `pyproject.toml` 的对应部分加入依赖。
> 3. 运行 `uv lock` 更新锁定文件。
> 4. 编写全面覆盖新功能的测试。

***

### 编写测试的指南 {#test-writing-guidelines}

想写出有效的测试，可以遵循：

- 在文档字符串里自然地描述测试做什么。
- 使用能说明用途的变量名。
- 编写充分的断言。

> [tab] 单元测试
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> def test_document_processor_handles_empty_input():
>     """Test processor gracefully handles empty document list."""
>     processor = DocumentProcessor()
>
>     result = processor.process([])
>
>     assert result.success
>     assert result.processed_count == 0
>     assert len(result.errors) == 0
> ```

> [tab] 集成测试
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @pytest.mark.requires("openai")
> def test_openai_chat_integration():
>     """Test OpenAI chat integration with real API."""
>
>     chat = ChatOpenAI()
>     response = chat.invoke("Hello")
>
>     assert isinstance(response.content, str)
>     assert len(response.content) > 0
> ```

> [tab] 模拟用法
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> def test_retry_mechanism(mocker):
>     """Test retry mechanism handles transient failures."""
>     mock_client = mocker.Mock()
>     mock_client.call.side_effect = [
>         ConnectionError("Temporary failure"),
>         {"result": "success"}
>     ]
>
>     service = APIService(client=mock_client)
>     result = service.call_with_retry()
>
>     assert result["result"] == "success"
>     assert mock_client.call.call_count == 2
> ```

### 提交拉取请求 {#submitting-your-pr}

测试通过且代码符合质量标准后：

1. 推送分支并创建拉取请求。
2. 按提供的模板填写。
3. 用[自动关闭关键词](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue#linking-a-pull-request-to-an-issue-using-a-keyword)引用相关议题，例如 `Fixes #123`。
4. 等待 CI 检查结束。

> [!NOTE]
>
> 如果拉取请求含有 AI 生成内容，须遵循[可以怎样使用大语言模型](/oss/python/contributing/overview#acceptable-uses-of-llms)中的规范。看起来是草率生成的垃圾内容的请求会直接关闭，不另行说明。

> [!WARNING]
>
> 请尽快处理 CI 失败。未在合理时间内通过 CI 的拉取请求，维护者可能会关闭。

## 寻求帮助 {#getting-help}

我们希望开发环境尽量容易配置。如果设置时遇到困难，请在[社区 Slack](https://www.langchain.com/join-community)提问，或在[论坛](https://forum.langchain.com/)发帖。

> [!TIP]
>
> 现在可以开始为 LangChain 贡献优质代码了！

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/code.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
