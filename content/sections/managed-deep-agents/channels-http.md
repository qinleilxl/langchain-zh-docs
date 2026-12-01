---
title: "Connect a Managed Deep Agent to a custom channel over HTTP"
titleZh: "通过 HTTP 将托管智能体接入自定义渠道"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-http"
descriptionZh: "从任意能发送 Webhook 的外部服务启动 Managed Deep Agents 运行，并通过你自己的传输方式返回回复。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 通过 HTTP 将托管智能体接入自定义渠道

> 从任意能发送 Webhook 的外部服务启动 Managed Deep Agents 运行，并通过你自己的传输方式返回回复。

HTTP 渠道为托管智能体提供任何外部服务都能调用的 HTTP 端点。适合 Managed Deep Agents 不直接支持的服务，例如订单系统、客服工具或自有应用。

你需要提供两个回调：一个验证请求，另一个将请求转换为消息，并指定调用者及消息所属的会话。Managed Deep Agents 负责可信交接、智能体运行和回复。若希望由平台管理服务接入，请参阅 [Slack](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

> [!NOTE]
>
> HTTP 渠道需要 `managed-deepagents>=0.8.0`。

`verify`、`parse` 和可选的 `post` 处于外部服务与智能体运行之间：

![三行流程图。外部服务行：入站事件通过服务商 Webhook 到达，服务商随后把回复交给用户。代码行：verify 验证签名，parse 解析内容与线程 ID 并返回消息，post 向目标发送回复。Managed Deep Agents 行：智能体在线程中运行，再将响应交给 post。](https://mintcdn.com/langchain-5e9cc07a/wGNSNd-dDeMyJxte/langsmith/images/http-channel-flow-light.png?fit=max\&auto=format\&n=wGNSNd-dDeMyJxte\&q=85\&s=fe9d50b87d5630b839dd1513ab508017)

## 项目结构 {#project-structure}

与其他渠道一样，HTTP 渠道声明放在 `channels/` 下：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  channels/
    orders.py
```

文件名就是渠道名称与端点路径的一部分。项目可声明多个 HTTP 渠道，但名称必须唯一。完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 添加 HTTP 渠道 {#add-an-http-channel}

<Steps>
<Step title="声明渠道">
<a id="declare-the-channel"></a>

```python channels/orders.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import channels

from lib.orders import parse, verify

channel = channels.http(
    provider="orders",
    verify=verify,
    parse=parse,
)
```

`provider` 指定外部服务，与渠道名称不同。Managed Deep Agents 把它与调用者 ID 一同传给 Agent Auth，解析本次运行可使用其凭据的[身份主体](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)。因此，提供商会为调用者 ID 划分命名空间。

为同一服务提供接入的多个渠道应该共享一个提供商。比如 Shopify 的 `channels/orders` 与 `channels/refunds` 都声明 `provider: "shopify"`，则同一 Shopify 用户会解析为同一主体。即使调用者 ID 完全相同，声明 `provider: "slack"` 的渠道也会解析出不同的主体。

声明渠道时会注册提供商，因此任何非空名称都可用。

</Step>
<Step title="验证请求">
<a id="verify-the-request"></a>

Managed Deep Agents 先调用 `verify`。返回 `True` 会继续调用 `parse`；返回 `False` 会以 `401` 拒绝请求。`verify` 可以用 `async def` 定义。

`verify` 接收一个 `HttpChannelRequest`，其中包含 Starlette 的 `request` 和原始 `raw_body` 字节。请基于原始字节验证签名，不要用重新序列化的请求体：

```python lib/orders.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import hashlib
import hmac
import os

from managed_deepagents import HttpChannelRequest


def verify(context: HttpChannelRequest) -> bool:
    secret = os.environ["ORDERS_WEBHOOK_SECRET"]
    digest = hmac.new(secret.encode(), context.raw_body, hashlib.sha256).hexdigest()
    received = context.request.headers.get("x-orders-signature", "")
    return hmac.compare_digest(f"sha256={digest}", received)
```

> [!WARNING]
>
> 此端点没有平台级身份验证。渠道事件路由在适配器内完成验证，不经过 Managed Deep Agents 入站验证。因此，`verify` 是公网与智能体运行之间唯一的验证关口。务必验证签名或共享密钥，不能无条件接受请求。

将签名密钥存为[部署密钥](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。如果 `verify` 回调抛出异常，请求会以 `500` 被拒绝。

应从环境变量解析渠道凭据，不要使用 `connections.get`，因为后者需要处于运行中。关于智能体工具在运行中使用的凭据，参见[管理连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

</Step>
<Step title="将请求解析成消息">
<a id="parse-the-request"></a>

`parse` 把已经验证的请求转成启动运行的消息，或忽略该事件。它接收与 `verify` 相同的 `HttpChannelRequest`，因此也能访问请求头，并且可以是异步回调。返回以下两种结构之一：

* `{"type": "message", "message": {...}}` 启动运行。
* `{"type": "ignore"}` 忽略事件。

两者都接受可选的 `response`，即一个 Starlette `Response`。

消息必须包含四个字段：

* **`user_id`**：从已验证事件中解析出的外部服务调用者 ID，以字符串表示。Agent Auth 用它匹配本次运行可使用其凭据的主体，因此应从经过验证的数据中提取，而不能取未验证字段。服务商 ID 为数字时，用 `str()` 转换。
* **`thread_id`**：运行所属会话的 UUID。Managed Deep Agents 会将其转为小写并映射到持久智能体线程，所以相同值会延续同一会话。
* **`target`**：指明服务商端回复目标的 JSON 值。它与智能体线程 UUID 不同。即使渠道只负责启动运行，也要提供此字段。
* **`content`**：消息文本，或一组 LangChain 内容块。

> [!WARNING]
>
> `thread_id` 必须是 UUID。其他值会被 Managed Deep Agents 以 `400` 拒绝，因此请先把外部会话 ID 映射为 UUID，再返回，例如用 `uuid.uuid5`。

将 `parse` 添加到包含 `verify` 的 `lib/orders` 文件。在文件顶部合并两个示例的导入，只保留一次对 `HttpChannelRequest` 的导入：

```python lib/orders.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import json
from langsmith import uuid7
from managed_deepagents import HttpChannelParseResult, HttpChannelRequest

ORDERS_NAMESPACE = uuid.UUID("6f0c9a3e-8f1a-4f5e-9c2b-7d4e1a2b3c4d")


def parse(context: HttpChannelRequest) -> HttpChannelParseResult:
    event = json.loads(context.raw_body)
    if event.get("type") != "order.comment":
        return {"type": "ignore"}
    return {
        "type": "message",
        "message": {
            "user_id": str(event["actor"]["id"]),
            "thread_id": str(uuid.uuid5(ORDERS_NAMESPACE, str(event["order"]["id"]))),
            "content": event["comment"]["body"],
            "target": str(event["order"]["id"]),
        },
        "raw_event": event,
    }
```

返回 `response` 可控制服务商收到的响应。对于消息，Managed Deep Agents 会在接受运行后发送它；对于忽略事件，则会立即发送。可以用它答复服务商的验证挑战，而不启动运行：

这个示例使用 Starlette 的 `JSONResponse`。使用前须将 Starlette 添加为项目依赖：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "starlette>=1.6.0"
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from starlette.responses import JSONResponse

return {
    "type": "ignore",
    "response": JSONResponse({"challenge": event["challenge"]}),
}
```

</Step>
<Step title="使用 post 发送回复">
<a id="send-replies"></a>

添加异步 `post` 回调，将智能体的最终回复交给外部服务。如果渠道只启动运行，可省略该回调。

`post` 接收一个包含已验证 `target` 和消息的输入。自动回复使用 `type: "content"`，带 `content` 字段。显式的原生消息使用 `type: "native"`，带 `native` 字段。返回已发布消息的 `id`，并可附带 `url`。

以下示例支持内容消息，拒绝原生消息。`target` 是由 `parse` 返回的订单 ID。

```python channels/orders.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os

import httpx
from managed_deepagents import HttpChannelPostInput, HttpPostedMessage, channels

from lib.orders import parse, verify


async def post(input: HttpChannelPostInput) -> HttpPostedMessage:
    if input["type"] != "content":
        raise ValueError("This adapter supports content messages only")
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://orders.example.com/api/comments",
            headers={"authorization": f"Bearer {os.environ['ORDERS_API_TOKEN']}"},
            json={"order_id": input["target"], "body": input["content"]},
        )
        response.raise_for_status()
    return {"id": str(response.json()["id"])}


channel = channels.http(
    provider="orders",
    verify=verify,
    parse=parse,
    post=post,
)
```

Managed Deep Agents 在运行完成后发布回复，不与服务商先前收到的 HTTP 响应合并。两种情况不会再自动回复：运行因[中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#respond-to-an-interrupt)暂停，或智能体自己已交付最终消息。`post` 失败会记录为投递失败。

可添加异步 `on_error(error, target)` 回调来处理运行或投递失败。它会替代默认错误回复，并接收已经验证的回复目标。

</Step>
</Steps>

## 调用端点 {#call-the-endpoint}

已部署 HTTP 渠道的请求路径使用渠道名，而非提供商名：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
POST https://<deployment-url>/channels/<name>/events
```

`channels/orders.py` 中的声明可通过 `/channels/orders/events` 访问。

请求体由 `parse` 回调解码。它可以读取 JSON、表单数据、文本或字节。以上示例接收 JSON。

如果 `parse` 没有返回自定义 `response`，Managed Deep Agents 会返回下列响应之一：

| 状态码 | 响应体 | 原因 |
| - | - | - |
| `202` | `{"status": "accepted", "deliveryId": "..."}` | 已启动运行。 |
| `202` | `{"status": "ignored"}` | `parse` 返回了忽略结果。 |
| `400` | `{"error": "invalid channel payload"}` | `parse` 抛出异常，例如解码器拒绝了请求体。 |
| `400` | `{"error": "invalid channel parse result"}` | `parse` 返回无法识别的结构。 |
| `400` | `{"error": "invalid channel message"}` | 消息的调用者、线程 UUID、内容或 JSON `target` 无效。 |
| `401` | `{"error": "invalid channel signature"}` | `verify` 拒绝了请求。 |
| `500` | `{"error": "channel verification failed"}` | `verify` 抛出了异常。 |
| `500` | `{"error": "channel runtime is not configured"}` | 托管运行时缺少必要配置。 |
| `500` | `{"error": "channel run could not be started"}` | 智能体运行未能启动。 |

`202` 表示这次运行已被接受，不代表已完成。如果配置了 `post`，智能体的回复会稍后通过它送达。

## 在智能体中读取事件 {#read-the-event-in-the-agent}

工具与中间件通过 [`runtime.thread.origin.channel`](https://docs.langchain.com/langsmith/python/managed-deep-agents-runtime#channel) 读取投递内容。上面解析器示例的 `provider` 是 `"orders"`。

从 `parse` 返回 `raw_event`，即可在 `runtime.thread.origin.channel.raw_event` 公开提供商的 JSON 数据。如果省略，`raw_event` 为 `None`。

回复的 `target` 保持私密，代码无法从渠道读取它。

Managed Deep Agents 根据已解析消息构建渠道的 `event`，不会重新解码请求体，也不会自动保留提供商事件。

## 部署智能体 {#deploy-the-agent}

HTTP 渠道不需要服务商授权，用标准命令即可部署。Managed Deep Agents 根据声明挂载端点。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv run mda deploy
```

将签名密钥及回复凭据放到项目的 `.env`，便于 `mda deploy` 将其作为部署密钥转发。然后在外部服务中将 `https://<deployment-url>/channels/<name>/events` 注册为 Webhook 目标。

## 将渠道适配器打包分享 {#share-a-channel-adapter-as-a-package}

可复用渠道适配器是用于创建 HTTP 渠道的软件包。单独发布针对服务商的代码，其他项目就能安装使用，而不必复制回调或修改 Managed Deep Agents SDK。

软件包负责验证请求、解析事件，以及按需投递回复。智能体运行与可信交接仍由 Managed Deep Agents 负责。

### 打包适配器 {#package-the-adapter}

要打包本指南的订单适配器，请将 `verify`、`parse`、`post` 及其辅助函数移到软件包内。密钥保存在环境变量中，而非公开的源代码。导出一个返回 HTTP 渠道声明的工厂：

在 `pyproject.toml` 中将 `managed-deepagents` 声明为普通 Python 依赖。将回调放到 `mda_orders/orders.py`，然后导出工厂：

```python mda_orders/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import HttpChannel, channels

from .orders import parse, post, verify


def orders_channel() -> HttpChannel:
    return channels.http(
        provider="orders",
        verify=verify,
        parse=parse,
        post=post,
    )
```

在软件包元数据中声明支持的 `managed-deepagents` 版本，发布前用这些版本进行测试。

### 在项目中使用软件包 {#use-the-package-in-a-project}

`mda-orders` 是示例包名，并非已发布的集成。要将它安装为应用依赖，并在 `channels/` 下声明渠道：

```python channels/orders.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from mda_orders import orders_channel

channel = orders_channel()
```

渠道文件名 `channels/orders.py` 决定端点路径为 `/channels/orders/events`。

在多个版本之间保持 `provider` 值 `"orders"` 不变，因为它为调用者身份划分命名空间。

### 发布之前 {#before-you-publish}

测试有效和无效签名、忽略事件、会话到线程的映射，以及回复投递。记录必要的环境变量、支持的事件类型和服务商限制。发布适配器并不会自动配置服务商资源，所以应说明如何创建服务商应用、配置凭据并注册 Webhook。

关于部署密钥和 Webhook 注册，见[部署智能体](#deploy-the-agent)。

## 另请参阅 {#see-also}

* [消息渠道概览](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)：了解渠道如何将消息服务接入智能体。
* [Slack](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels-slack.md)：改用平台管理的 Slack 渠道。
* [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)：验证调用者并将渠道运行限制在识别出的用户范围内。
* [部署智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)：配置并部署托管智能体。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-channels-http.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
