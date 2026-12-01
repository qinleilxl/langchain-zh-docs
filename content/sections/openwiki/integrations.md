---
title: Coding-agent integrations
titleZh: 编程智能体集成
source: https://docs.langchain.com/oss/openwiki/integrations
status: translated
descriptionZh: 在现有编程智能体中，使用宿主模型和工具运行 OpenWiki。
---

# 编程智能体集成

OpenWiki 能在已有的编程智能体中运行，不必启动自己的模型。编程智能体用自己的仓库工具调查代码库、规划 Wiki，并撰写分配到的各页。OpenWiki 负责持久保存各页面任务的生命周期，以及验证和保存事实声明、处理源证据的变化和按确定的规则收尾。

由宿主驱动的运行仅支持仓库[代码模式](/oss/openwiki/code-mode)，不支持[个人模式](/oss/openwiki/personal-mode)。运行时使用已认证的编程智能体模型会话，因此不需要为 OpenWiki 配置提供商凭据。这种方式暂不支持来自连接器的上下文，包括 LangSmith。宿主按顺序撰写页面；[并行页面工作进程](/oss/openwiki/code-mode#parallel-page-workers)只用于原生 CLI。

## 安装集成 {#install-an-integration}

受支持的宿主有 **Codex**、**Claude Code**、**GitHub Copilot**、**OpenCode**、**Cursor**、**IBM Bob**（Bob Shell）、**Kiro**、**Oh My Pi**（`omp`）和 **Antigravity CLI**。默认对当前用户安装，安装一次可在任意 Git 仓库使用：

```bash
openwiki integrations install codex
openwiki integrations install claude
openwiki integrations install copilot
openwiki integrations install opencode
openwiki integrations install cursor
openwiki integrations install bob
openwiki integrations install kiro
openwiki integrations install omp
openwiki integrations install antigravity
```

安装后重启编程智能体。然后打开仓库，发出下面的请求：

```txt
Initialize this repository's OpenWiki from the current source and tests.
```

如果仓库已有 Wiki，可以这样请求更新：

```txt
Update this repository's OpenWiki for changes since its last successful run.
```

集成还会提供[搜索和阅读工具](/oss/openwiki/search-and-link)，宿主智能体可以查询现有 Wiki，无需启动文档生成。

### 检查或卸载 {#inspect-or-uninstall}

```bash
openwiki integrations list
openwiki integrations uninstall <codex|claude|copilot|opencode|cursor|bob|kiro|omp|antigravity>
```

将 `--project [path]` 加到 `list`、`install` 或 `uninstall` 命令中，可仅查看或更改某个仓库的配置。项目路径会解析为 Git 仓库根目录。

不同宿主的用户级配置位置：

- **OpenCode**：`~/.config/opencode`
- **IBM Bob / Bob Shell**：`~/.agents/skills` 和 `~/.bob/settings/mcp.json`（项目级使用 `.agents/skills` 和 `.bob/mcp.json`）
- **Kiro**：`~/.kiro/skills` 和 `~/.kiro/settings/mcp.json`
- **Oh My Pi**：默认配置使用 `~/.omp/agent`。命名配置或通过 `PI_CODING_AGENT_DIR` 更改目录时，使用 `--project`。
- **Antigravity CLI**：`~/.gemini/antigravity-cli/skills` 和 `~/.gemini/config/mcp_config.json`

## Pi 软件包 {#pi-package}

Pi 通过 npm 软件包加载 OpenWiki 的技能、检索和生命周期工具：

```bash
pi install npm:openwiki
```

需要安装到当前项目时，使用 `pi install --local npm:openwiki`。Pi 扩展通过 Node 启动 OpenWiki CLI，所以不需要把 `openwiki` 加入 `PATH`。`openwiki integrations install` 不支持以 Pi 为目标。

## 宿主驱动的运行流程 {#how-host-driven-runs-work}

宿主驱动的运行使用与 `openwiki --init`、`openwiki --update` 相同的可恢复页面任务流程。编程智能体负责调查仓库和撰写页面；OpenWiki 验证完成情况，保存[有据可查的事实声明](/oss/openwiki/code-mode#grounded-claims)，并通过 MCP 完成元数据处理。

每页中，宿主只提交需要处理的事实声明决定（确认、修订、新增或撤回）。OpenWiki 保留不受影响的事实声明，应用显式决定，并验证最终状态已经持久保存才结束。当宿主需要当前页面的完整事实声明时，可以调用 `openwiki_inspect_page_claims`。

### `openwiki_begin` 的结果数量上限 {#result-capping-in-openwiki-begin}

> [!NOTE]
>
> 结果数量限制需要 OpenWiki v0.8.0 或更高版本。

仓库中变更的文件或事实声明问题较多时，`openwiki_begin` 的响应可能很大。为避免超出传输限制，OpenWiki 会限制返回列表的长度，同时提供准确的总数，以便宿主补齐省略的数据。

- **`changedPathCount`**（`number`）：自上一次运行以来变更的仓库路径总数。
- **`changedPathsTruncated`**（`boolean`）：`changedPaths` 是否因 200 条路径的上限而省略条目。每个 `pageUpdateWindows` 条目也有自己的 `changedPathCount` 和 `changedPathsTruncated`。各窗口的路径列表平分这 200 条配额。
- **`claimIssueCount`**（`number`）：预检发现的事实声明问题总数。
- **`claimIssuesTruncated`**（`boolean`）：`claimIssues` 是否因 50 条问题的上限而省略条目。
- **`claimIssuePages`**（`string[]`）：所有存在事实声明问题的页面，包括其具体问题未列入 `claimIssues` 的页面。

`changedPathsTruncated` 为 `true` 时，可从 Git 恢复完整的路径列表。每个 `pageUpdateWindows` 条目用 `baseGitHead` 表示自己的基准。对每个有 `baseGitHead`（不是 `fullReview`）的窗口，列出自该基准以来已提交的变更：

```bash
git diff --name-only <baseGitHead>..HEAD
```

每个窗口还要添加已跟踪文件的未提交变更以及未跟踪文件：

```bash
git diff --name-only HEAD
git ls-files --others --exclude-standard
```

从结果中排除 `openwiki/` 和 `.openwikiignore` 路径。

规划和页面任务内部会读取完整的运行状态，因此截断不影响执行的正确性。仅在需要向用户展示完整列表，或在调用 `openwiki_submit_plan` 前自行决定如何分派任务时，宿主才需要使用这些截断字段。

### 延后处理计划外的事实声明问题 {#defer-unplanned-claim-issues}

> [!NOTE]
> `deferUnplannedClaimIssues` 需要 OpenWiki v0.9.0 或更高版本。

默认情况下，`update` 运行调用 `openwiki_submit_plan` 时，会为每个存在过期或未解决事实声明的现有页面自动添加页面任务，即使宿主没有把这些页面列入计划。若只想更新宿主明确纳入计划的页面，请在 `openwiki_submit_plan` 的输入中将 `deferUnplannedClaimIssues` 设为 `true`：

- **`deferUnplannedClaimIssues`**（可选，类型为 `boolean`，默认值为 `false`）：设为 `true` 后，OpenWiki 不会为存在事实声明问题的计划外页面自动插入任务。这些页面会被记录为延后处理；本次运行会处理完计划内任务，但更新元数据会标记为已中断，直到后续完整更新处理完这些页面。
  此选项仅适用于 `update` 运行。在 `init` 运行中设置它会返回 `invalid_input` 错误。

## 另请参阅 {#see-also}

- [搜索和链接 Wiki](/oss/openwiki/search-and-link)
- [代码模式](/oss/openwiki/code-mode)
- [CLI 命令参考](/oss/openwiki/cli-reference)
- [快速开始](/oss/openwiki/quickstart)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/integrations.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
