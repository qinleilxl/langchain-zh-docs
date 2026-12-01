---
title: "Evaluate Managed Deep Agents"
titleZh: "评估 Managed Deep Agents"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-evals"
descriptionZh: "使用编码智能体和 eval-engineering 技能为 Managed Deep Agents 开发 Harbor 评估。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 评估 Managed Deep Agents

> 使用编码智能体和 eval-engineering 技能为 Managed Deep Agents 开发 Harbor 评估。

Managed Deep Agents 使用 [Harbor](https://www.harborframework.com/docs/tasks) 任务进行评估。用配有 [`eval-engineering` 技能](https://github.com/langchain-ai/langchain-skills/blob/main/config/skills/eval-engineering/SKILL.md)的编码智能体检查项目，起草供你审核的任务规范，再在 `evals/` 下编写完整任务。

Managed Deep Agents 初始化 Harbor 工作区。Harbor 让托管智能体在隔离环境中执行各个任务，然后记录结果。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 前置条件 {#prerequisites}

开始评估前，请准备：

* 用 `mda init` 创建的 Managed Deep Agents 项目，或已经包含智能体入口的现有项目。
* [`uv`](https://docs.astral.sh/uv/)，用于运行固定版本的 Harbor 及其插件。
* [Docker](https://docs.docker.com/get-docker/)，供 Harbor 创建任务环境。
* 编码智能体。支持 Agent Skills 的智能体可以直接安装 `eval-engineering`，其他智能体则需在会话中提供技能指令。

## 添加 `eval-engineering` 技能 {#add-the-eval-engineering-skill}

[`eval-engineering` 技能](https://github.com/langchain-ai/langchain-skills/blob/main/config/skills/eval-engineering/SKILL.md)指导编码智能体识别当前智能体、提出任务规范，并构建经过审核的 Harbor 任务。要将它添加到当前项目，请运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from npx-skills skills add langchain-ai/langchain-skills --skill eval-engineering --yes
```

你可以使用任意编码智能体。

> [!TIP]
>
> 若要使用 [Deep Agents Code](https://docs.langchain.com/oss/deepagents/code/overview.md)（`dcode`），请通过以下命令安装：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> curl -LsSf https://langch.in/dcode | bash
> ```
>
> 关于提供商的设置与交互用法，请参阅 [Deep Agents Code 快速开始](https://docs.langchain.com/oss/deepagents/code/quickstart.md)。

## 用编码智能体开发评估 {#develop-evals-with-a-coding-agent}

<Steps>
<Step title="初始化评估工作区">
<a id="initialize-the-eval-workspace"></a>

在项目根目录运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda evals init -i
```

交互式交接会列出检测到的编码智能体，包括 Deep Agents Code、Claude Code、Codex 和 Cursor。选择后，程序会在项目目录中启动该智能体，并运行 eval-engineering 提示词。你也可以复制提示词交给其他智能体，或退出后再回来。

初始化会创建：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
├── evals/
│   └── harbor-job.json
└── .mda/
    └── evals/
        ├── runtime.json
        └── harbor-adapter/
```

`evals/harbor-job.json` 由用户管理。Managed Deep Agents 只在缺少该文件时写入它，因此后续修改会保留下来。`.mda/evals/` 下的文件是自动生成的。

</Step>
<Step title="启动编码智能体会话">
<a id="start-the-coding-agent-session"></a>

交接会要求所选编码智能体安装 `eval-engineering` 技能，并将其用于本项目。如果你已经添加该技能，直接在当前会话继续即可。

让编码智能体遵循该技能的审核流程，并使用 Managed Deep Agents 的任务目录布局：

> [accordion] 使用 eval-engineering 技能开发 Harbor 评估
>
> 使用 eval-engineering 技能为这个托管智能体开发 Harbor 评估。
> 先检查本项目和现有评估，再起草任务规范。
> 等我审核后，再将获批任务直接实现到以下目录：
> evals/\<task>/。

和编码智能体一起审核任务规范、任务指令、环境、验证器以及可复用的项目知识。设计获得批准后，编码智能体才会编写可运行的任务。

</Step>
<Step title="审核 Harbor 任务">
<a id="review-the-harbor-task"></a>

`evals/` 的直接子目录中，每个包含指令和测试的目录都是一个 Harbor 任务：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
evals/
├── harbor-job.json
└── <task>/
    ├── Task.md
    ├── instruction.md
    ├── task.toml
    ├── environment/
    │   └── Dockerfile
    └── tests/
        ├── test.sh
        └── <verifier>
```

`Task.md` 是经人工审核的规范。`instruction.md` 告诉智能体任务要求。Harbor 构建任务环境，运行托管智能体，再运行 `tests/test.sh`。验证器将数值奖励写入 `/logs/verifier/reward.txt`，或将数值指标写入 `/logs/verifier/reward.json`。

完整任务格式见 [Harbor 任务文档](https://www.harborframework.com/docs/tasks)。

</Step>
<Step title="运行评估">
<a id="run-the-evals"></a>

交接中包含针对当前项目和 Shell 配置的命令。请在项目根目录运行该命令。

在 macOS 或 Linux 上，命令如下：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
HARBOR_LANGSMITH_DATASET=mda-my-agent-evals \
PYTHONPATH=.mda/evals/harbor-adapter \
uv run --env-file .env --python 3.12 --with 'harbor[langsmith]==0.21.0' harbor run \
  --config evals/harbor-job.json --yes \
  --plugin mda_harbor.job_plugin:MDAJobPlugin \
  --plugin mda_harbor.langsmith_plugin:LangSmithPlugin
```

将 `my-agent` 替换成项目目录名。生成的命令会填入该名称，并在 Windows 上使用 PowerShell 语法。

修改智能体后重新运行命令，即可纳入项目更改。

</Step>
<Step title="查看结果">
<a id="inspect-the-results"></a>

打开 Harbor 结果：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run --python 3.12 --with 'harbor[langsmith]==0.21.0' \
  harbor view .mda/evals/jobs
```

与编码智能体一起查看失败的试验。如果评估未能衡量预期行为，就更新任务或验证器；如果评估暴露了产品缺陷，就更新托管智能体。之后重新运行同一条 Harbor 命令。

</Step>
</Steps>

## 编辑 Harbor 作业 {#edit-the-harbor-job}

编辑 `evals/harbor-job.json`，可更改数据集、尝试次数、并发、环境设置或智能体环境变量。再次运行 `mda evals init` 时，Managed Deep Agents 会保留该文件。

## 在 LangSmith 中记录运行 {#record-runs-in-langsmith}

设置 `LANGSMITH_API_KEY` 后，LangSmith 插件会把 Harbor 运行记录到 `HARBOR_LANGSMITH_DATASET` 指定的数据集。

## 另请参阅 {#see-also}

* [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md)：查看 `mda evals init` 和相关选项。
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)：在智能体通过评估后进行部署。
* [Deep Agents Code 快速开始](https://docs.langchain.com/oss/deepagents/code/quickstart.md)：安装并运行 `dcode`。
* [Harbor 集成](https://docs.langchain.com/langsmith/harbor-integrations.md)：在 LangSmith 中记录 Harbor 作业。
* [Harbor 任务文档](https://www.harborframework.com/docs/tasks)：配置任务、环境和验证器。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-evals.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
