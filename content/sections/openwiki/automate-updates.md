---
title: Automate updates
titleZh: 自动更新
source: https://docs.langchain.com/oss/openwiki/automate-updates
status: translated
descriptionZh: 用 GitHub Actions、GitLab CI 或 Bitbucket Pipelines 定期更新 OpenWiki 文档。
---

# 自动更新

OpenWiki 可以定期刷新仓库文档，在 Wiki 发生变化时创建拉取请求或合并请求。[OpenWiki 仓库](https://github.com/langchain-ai/openwiki/tree/main/examples)中提供了示例工作流。

## 添加工作流 {#add-a-workflow}

复制适合你的 Git 托管服务的示例：

| 托管服务 | 示例 | 目标位置 |
| --- | --- | --- |
| GitHub Actions | [`openwiki-update.yml`](https://github.com/langchain-ai/openwiki/blob/main/examples/openwiki-update.yml) | `.github/workflows/openwiki-update.yml` |
| GitLab CI | [`openwiki-update.gitlab-ci.yml`](https://github.com/langchain-ai/openwiki/blob/main/examples/openwiki-update.gitlab-ci.yml) | `.gitlab-ci.yml`，或从现有流水线引用此文件 |
| Bitbucket Pipelines | [`openwiki-update.bitbucket-pipelines.yml`](https://github.com/langchain-ai/openwiki/blob/main/examples/openwiki-update.bitbucket-pipelines.yml) | `bitbucket-pipelines.yml`，然后为 `openwiki-update` 自定义流水线设置执行计划 |

## 在 CI 中运行更新 {#run-update-in-ci}

在 CI 中为仓库生成或刷新文档，使用以下命令：

```bash
openwiki code --update --print
```

不需要在 CI 中运行 `--init`。只要工作流为提供商和模型配置了所需的环境变量，`--update` 也能在还没有 `openwiki/` 时生成初始文档。

通过仓库密钥或 CI 变量提供凭据。常用的值包括：

- 提供商 API 密钥，或无需密钥的提供商所用的凭据，例如 Copilot OAuth 令牌、云服务凭据
- `OPENWIKI_PROVIDER`
- `OPENWIKI_MODEL_ID`
- `LANGSMITH_API_KEY`（可选，用于跟踪轨迹）
- `OPENWIKI_LANGSMITH_API_KEY`（可选，适用于使用 [LangSmith 连接器](/oss/openwiki/code-mode#langsmith-connector)的仓库）

当相关文件变化时，定时工作流会把生成的 Wiki、`openwiki/.claims/` 下的事实声明、`AGENTS.md`、`CLAUDE.md` 以及工作流文件一起纳入文档拉取请求。

使用持久工作区时，OpenWiki 可根据 `openwiki/.run.json` 和 `openwiki/.page-manifest.json` 继续生成仓库文档。临时 CI 执行器若未保存工作区，失败后会重新开始。如果运行在部分页面完成后失败，OpenWiki 仍可以发布已完成的部分。

## 无内容更改的更新 {#empty-updates}

当 `--update` 确认无需变更时，会跳过模型调用，不改动 Wiki 内容，但仍刷新 `openwiki/.last-update.json`，让时效性检查知道已执行过检查。如果 Wiki Markdown 和事实声明都没有变化，CI 不会创建拉取请求。

## CI 遥测数据 {#telemetry-in-ci}

定时任务和 CI 运行会通过共用的 CI 标识发送匿名的可靠性遥测数据。要在 CI 中禁用遥测，可设置：

```bash
OPENWIKI_TELEMETRY_DISABLED=1
```

可以取消注释示例工作流中的对应行。想了解采集内容以及如何在本地关闭遥测，请参阅[自定义 OpenWiki](/oss/openwiki/customize#telemetry)。

## 另请参阅 {#see-also}

- [代码模式](/oss/openwiki/code-mode)
- [模型提供商](/oss/openwiki/providers)
- [CLI 命令参考](/oss/openwiki/cli-reference)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/automate-updates.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
