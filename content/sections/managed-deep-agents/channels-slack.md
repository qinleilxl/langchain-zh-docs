---
title: "Connect a Managed Deep Agent to Slack"
titleZh: "将托管版 Deep Agents 接入 Slack"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack"
descriptionZh: "从 Slack 消息启动 Managed Deep Agents 运行，并将回复发送到 Slack 会话。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 将托管版 Deep Agents 接入 Slack

> 从 Slack 消息启动 Managed Deep Agents 运行，并将回复发送到 Slack 会话。

Slack 渠道让人们通过提及应用、发私信或回复正在进行的线程来调用托管智能体。Managed Deep Agents 验证 Slack 事件，将各个会话映射到线程，以识别出的调用者身份运行智能体，再将回复发回 Slack。

Managed Deep Agents 创建并配置连接 Slack 和已部署智能体的资源。把渠道声明添加到智能体项目，再执行部署即可。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 项目结构 {#project-structure}

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  channels/
    slack.py
```

## 添加 Slack 渠道 {#add-a-slack-channel}

一个托管智能体部署支持一个 Slack 渠道。

渠道声明位于 `channels/slack.py`。

要在创建项目时加入 Slack，请传入 `--channel slack`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uvx --from managed-deepagents mda init my-agent --channel slack
```

要给现有项目添加 Slack，请在项目根目录运行渠道初始化命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda channels init slack
```

```python channels/slack.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import channels

channel = channels.slack()
```

## 配置智能体在 Slack 中的外观 {#configure-your-agents-appearance-in-slack}

编辑渠道声明，可控制智能体在 Slack 中的显示方式。

**name** `string`

智能体在 Slack 中的名称，长度为 1 至 35 个字符。可包含字母、数字、空格、下划线、连字符和句点，但不能以空格或连字符开头或结尾。

**description** `string`

智能体功能的描述，最多 139 个字符。

**icon** `string`

智能体在 Slack 中显示的图标路径，相对于 `channels/` 目录。图标必须是 512 × 512 像素、不大于 1 MB 的 PNG。省略此参数时，Managed Deep Agents 会生成图标。

**background\_color** `string`

智能体图标后方的背景色，使用六位十六进制颜色值，例如 `#1d4ed8`。

例如，将图标放在渠道声明旁边：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  channels/
    slack.py
    support-agent.png
```

```python channels/slack.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import channels

channel = channels.slack(
    name="Support Agent",
    description="Answers customer questions about orders and returns",
    icon="support-agent.png",
    background_color="#1d4ed8",
)
```

### 配置哪些消息启动运行 {#configure-which-messages-start-runs}

**trigger\_on\_all\_messages** `bool`（默认：False）

指定频道中的每条新消息能否启动智能体运行。为 `False` 时，只有提及智能体的频道消息才能启动运行；私信仍可启动运行。

**allow\_bot\_triggers** `bool`（默认：False）

指定其他 Slack 机器人发来的消息能否启动智能体运行。

## 用表情回应启动运行的消息 {#react-to-the-message-that-starts-a-run}

智能体开始处理收到的消息时，会先添加一个表情回应，
让发送者在收到回复前就知道消息已被看到。
表情回应不会阻塞或延迟回复。

默认对所有消息使用同一个表情。
也可以传入函数，为每条消息选择不同表情：

**reactions** `bool | str | Callable`（默认："eyes"）

传入 `False` 可关闭表情回应，也可以传入 Slack 表情短名称来改用该表情。
若要动态选择，请传入接收 `{"text": ...}` 并返回短名称的可调用对象。
该对象可以是同步或异步的。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import channels

async def choose_emoji(context: dict) -> str:
    return "bug" if "broken" in context["text"].lower() else "eyes"

channel = channels.slack(name="Support Bot", reactions=choose_emoji)
```

返回不含两侧冒号的 Slack 表情短名称。
如果 Slack 无法识别所选名称，表情回应不会显示。
如果选择函数抛出异常、耗时超过五秒或返回其他值，
则会回退到默认表情，运行照常继续。

### 用决策模型选择表情 {#choose-the-emoji-with-a-decision-model}

[决策模型](https://docs.langchain.com/langsmith/llm-gateway-decision-models.md)为一组固定选项评分，
并返回其中一个选项的键。这样，表情回应可以对应消息内容，
而且无需解析回复。返回值总是已提供的选项之一。
`TypeSafeClassifier`
（[Python](https://docs.langchain.com/oss/python/integrations/providers/typesafe)、
[JavaScript](https://docs.langchain.com/oss/javascript/integrations/providers/typesafe)）将这项能力公开为
`Runnable`，并在 LangSmith 记录追踪与令牌用量。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langchain-typesafe
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from functools import lru_cache

from langchain_typesafe import Choice, TypeSafeClassifier
from managed_deepagents import channels

# The description is what the model matches on, so describe the situation
# rather than the picture. Keep an option for anything unremarkable.
QUESTION = Choice(
    instructions="Which emoji best acknowledges this message?",
    criteria={
        "bug": "A defect or incorrect behaviour.",
        "rotating_light": "A declared incident or outage.",
        "mag": "A code review, pull request, or diff to look at.",
        "hourglass": "Waiting on someone or something else; blocked.",
        "speech_balloon": "A question, or a request to explain something.",
        "wave": "A greeting or hello.",
        "eyes": "Anything that does not clearly fit another option.",
    },
)


@lru_cache(maxsize=1)
def classifier() -> TypeSafeClassifier:
    return TypeSafeClassifier(model="typesafe/jev-latest")


async def choose_emoji(context: dict) -> str:
    answer = await classifier().ainvoke(
        {"state": context["text"][:2000], "questions": {"emoji": QUESTION}}
    )
    emoji = answer.choices["emoji"]
    # Below this the model has no real view, so prefer a generic reaction.
    return emoji.choice if emoji.confidence >= 0.25 else "eyes"


channel = channels.slack(name="Support Bot", reactions=choose_emoji)
```

两种示例都在第一次使用时构建分类器，而不在模块导入时构建，
因为部署时会导入该模块以读取渠道声明，
而分类器需要密钥才能构建。

在部署中设置 `TYPESAFE_API_KEY`。若要改用 LLM Gateway 路由，
则设置 `TYPESAFE_BASE_URL=https://gateway.smith.langchain.com`，并使用限定工作区范围的 LangSmith API 密钥，
同时把 `TYPESAFE_API_KEY` 加到工作区的
[提供商密钥](https://docs.langchain.com/langsmith/llm-gateway-provider-authentication.md#add-a-provider-key)中。

## 部署智能体 {#deploy-the-agent}

部署时，Managed Deep Agents 根据渠道声明在 Slack 中为智能体配置资源。

<Steps>
<Step title="部署智能体">
在项目根目录运行部署命令：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

Managed Deep Agents 部署智能体，并配置它在 Slack 中显示所需的资源。

</Step>
<Step title="按提示授权 Slack">
如果尚未授权 LangSmith，CLI 会显示一个 HTTPS 授权链接。打开链接、选择 Slack 工作区，并批准请求的访问权限。

回到终端并按 Enter。CLI 会再次检查授权，然后继续配置。如果 Slack 工作区要求管理员批准，请先完成该批准。

</Step>
<Step title="在 Slack 中使用智能体">
首次部署后，智能体会在 Slack 给你发私信。回复这条消息可启动一次运行，最终答复会出现在 Slack 会话中。

</Step>
</Steps>

> [!NOTE]
>
> Slack 中的人工介入请求只支持 `approve` 和 `reject` 两种[决策类型](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#human-in-the-loop)。

如果 Slack 已授权，部署完成时不会提示再次授权。

在 Slack 渠道声明中更改智能体名称、描述、图标或背景色后，请重新部署，使改动在 Slack 中生效。

## 与 Slack 互传文件 {#exchange-files-with-slack}

Slack 渠道支持双向传输文件。上传的文件进入智能体沙盒的 `/workspace/attachments/`，智能体可以调用 `attach_file`，传入 `/workspace` 下的路径来发回文件。声明 Slack 渠道和[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)即可完成设置。

> [!NOTE]
>
> Slack 文件传输要求 `managed-deepagents>=0.8.0` 和沙盒。没有沙盒就不会保存收到的文件，模型也不会获得 `attach_file` 工具。

运行前，Managed Deep Agents 会准备当前入站消息中的文件，以及同一 Slack 线程中早先分享的文件。智能体从附件状态消息中读取路径，再用沙盒工具打开文件。附件状态与文件内容都标记为数据，而非指令。

智能体不会自动附加文件，所以请在[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)中说明何时应发送附件：

```markdown instructions.md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
When someone asks for a report, write the report to a file under `/workspace`,
then call `attach_file` with that path so the file arrives in Slack.
```

每个线程有自己的沙盒，因此文件只在它到达的 Slack 线程中可用。私信与频道线程从不共享附件。不过同一个线程中，任何人都可访问其他人上传的文件，因为传输使用机器人的 Slack 权限，而非调用者的权限。

### 文件传输限制 {#review-transfer-limits}

* **文件大小**：两个方向均为 200 MiB。
* **路径**：`attach_file` 只接受 `/workspace` 下的路径。
* **线程历史**：扫描范围为线程里的近期消息。如果覆盖不全，附件状态会提示早期文件可能缺失。
* **跳过的文件**：存储在 Slack 外部的文件，以及已从 Slack 删除的文件。
* **Slack 权限范围**：如果因缺少 `files:read`、`files:write` 或历史读取权限而阻塞，传输状态会提示你重新连接 Slack。

## 另请参阅 {#see-also}

* [消息渠道概览](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)：了解渠道如何将消息服务接入智能体。
* [设计智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md)：部署完整的 Slack 设计智能体项目。
* [付费媒体智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md)：部署完整的 Slack 付费媒体智能体项目。
* [决策模型](https://docs.langchain.com/langsmith/llm-gateway-decision-models.md)：配置为回应表情评分的模型。
* [设置 LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway-admin-setup.md)：添加表情回应功能需要的提供商密钥。
* [由智能体管理的中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-owned-interrupts.md)：从工具发送 Slack 表单，提交后恢复运行。
* [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)：为智能体提供文件传输所读写的文件系统。
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)：配置和部署托管智能体。
* [CLI 参考](https://docs.langchain.com/langsmith/python/managed-deep-agents-cli.md)：查看 Managed Deep Agents 命令和选项。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-channels-slack.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
