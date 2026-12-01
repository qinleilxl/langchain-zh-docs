---
title: "Build a custom frontend for a Managed Deep Agent"
titleZh: "为托管智能体构建自定义前端"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-custom-frontend"
descriptionZh: "在自己的 Web 或 Python 应用中，使用 LangChain 前端 SDK 和 LangGraph SDK 调用 Managed Deep Agents 部署。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为托管智能体构建自定义前端

> 在自己的 Web 或 Python 应用中，使用 LangChain 前端 SDK 和 LangGraph SDK 调用 Managed Deep Agents 部署。

自定义前端是你编写的、直接调用部署的应用，无需通过[消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)或 [LangSmith Studio](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development.md#start-local-studio)访问智能体。如果智能体需要嵌入你控制的产品界面，例如支持控制台、内部仪表板或面向客户的聊天页面，就可以使用自定义前端。

Managed Deep Agents 部署运行在 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 上。因此，前端和其他 Agent Server 客户端一样，调用相同的线程、运行和流式端点。智能体侧不需要为前端进行任何改动。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 选择身份验证模式 {#choose-an-identity-mode}

前端代码运行的位置决定了它能使用哪种[身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)模式。LangSmith API 密钥可访问整个工作区，绝不能传给浏览器。

| 前端 | 凭据保存位置 | 身份验证模式 |
| - | - | - |
| 浏览器应用（React、Vue、Svelte、Angular） | 用户的浏览器 | [Supabase](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md#configure-identity-with-supabase) |
| 转发浏览器请求的服务端路由或代理 | 你的服务器 | [LangSmith API 密钥](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md#configure-identity-with-a-langsmith-api-key)或[自有后端](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md#configure-identity-with-your-own-backend) |
| Python 应用（Streamlit、Gradio、Dash） | 你的服务器 | LangSmith API 密钥 |
| 使用 `mda dev` 本地开发 | 无需凭据 | 任意模式 |

使用后端身份验证时，浏览器不会调用部署。你的 API 先验证用户，然后带入站密钥调用部署。Supabase 和后端身份验证还能为每位已登录用户提供私有线程。默认 API 密钥模式不提供这种隔离，持有该密钥的所有调用者共享同一个线程空间。

> [!WARNING]
>
> 持有 LangSmith API 密钥的人都能访问部署以及工作区中的其他资源。把密钥放进浏览器 JavaScript，会对每位访客暴露密钥。浏览器直接调用部署时请用 Supabase，否则请将凭据留在浏览器所调用的服务端路由中。

## 连接到部署 {#connect-to-the-deployment}

前端需要两个值：

**部署 API URL。** `mda deploy` 输出的是 LangSmith 部署控制台 URL，不是 API URL。请打开控制台，从部署详情复制 **API URL**。[`mda dev`](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development) 启动的本地服务器会在 CLI 输出的 URL 上提供相同的路由。

**助手 ID。** 客户端传入[智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#parameters)中的智能体 `name`，Managed Deep Agents 也会使用这个值作为图 ID：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="research-assistant",  # [!code highlight]
    model="openai:gpt-6.1-sol",
)
```

若智能体名为 `research-assistant`，客户端通过 `assistantId: "research-assistant"` 指定它。重命名会改变客户端传入的值，因此应把名称视为部署公开接口的一部分。

## 构建 Web 前端 {#build-a-web-frontend}

[LangChain 前端 SDK](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)将浏览器应用连接到 Agent Server 部署。`useStream` 以响应式值的形式提供消息、工具调用、中断与线程状态：

| 框架 | 软件包 | 入口 |
| - | - | - |
| React | `@langchain/react` | `useStream` |
| Vue | `@langchain/vue` | `useStream` |
| Svelte | `@langchain/svelte` | `useStream` |
| Angular | `@langchain/angular` | `injectStream` |

前端是 Web 应用，因此不管智能体用 Python 还是 TypeScript 编写，这些示例都使用 TypeScript。

将钩子指向部署 API URL，并指定智能体名称：

```tsx Chat.tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { useState } from "react";

export function Chat() {
  const [input, setInput] = useState("");
  const stream = useStream({
    apiUrl: import.meta.env.VITE_DEPLOYMENT_API_URL,
    assistantId: "research-assistant",
    defaultHeaders: { Authorization: `Bearer ${accessToken}` },
  });

  return (
    <main>
      {stream.messages.map((message) => (
        <p key={message.id}>{message.text}</p>
      ))}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          stream.submit({ messages: [{ type: "human", content: input }] });
          setInput("");
        }}
      >
        <input value={input} onChange={(event) => setInput(event.target.value)} />
        <button type="submit" disabled={stream.isLoading}>
          Send
        </button>
      </form>
    </main>
  );
}
```

`defaultHeaders` 带上已登录用户通过身份验证流程拿到的 Supabase 访问令牌。使用默认 API 密钥模式时，请改传 `apiKey`，SDK 会将其作为 `x-api-key` 发送。只能在服务端运行的代码中执行这一操作。

以下模式可原样应用于 Managed Deep Agents 部署：[渲染工具调用](https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md)、[生成式界面](https://docs.langchain.com/oss/python/langchain/frontend/generative-ui-overview.md)、[人工审批](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md)、[提交队列](https://docs.langchain.com/oss/python/langchain/frontend/message-queues.md)和[持久化重新连接](https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin.md)。

### 处理授权中断 {#handle-authorization-interrupts}

如果智能体需要某个调用者尚未授权的[用户连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)，运行会暂停，`stream.interrupt` 中会带有凭据授权数据。浏览器前端显示授权链接，并使用 `stream.respond` 恢复运行。有关数据结构和完整示例，见[处理授权中断](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md#handle-the-authorization-interrupt)。

## 构建 Python 前端 {#build-a-python-frontend}

Streamlit、Gradio 和 Dash 在服务端渲染，LangSmith API 密钥不会进入浏览器，可以直接使用默认密钥模式，无需额外配置。三者都使用同一个 [LangGraph SDK](https://reference.langchain.com/python/langgraph-sdk) 客户端，所以下面的连接代码都适用。

将 SDK 与应用框架一起安装：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langgraph-sdk streamlit
```

创建客户端，再在某个线程中发起流式运行：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_sync_client

client = get_sync_client(
    url=DEPLOYMENT_API_URL,
    api_key=LANGSMITH_API_KEY,
)

thread = client.threads.create()

for chunk in client.runs.stream(
    thread["thread_id"],
    "research-assistant",
    input={"messages": [{"role": "user", "content": "Summarize this week's incidents."}]},
    stream_mode="messages",
):
    ...
```

循环行为取决于以下三个细节：

* **`api_key`**：设置 `x-api-key` 请求头。如果改传 `headers={"x-api-key": ...}`，会抛出 `ValueError: Cannot set reserved header 'x-api-key'`。
* **环境变量回退**：省略 `api_key` 时，客户端依次尝试 `LANGGRAPH_API_KEY`、`LANGSMITH_API_KEY` 和 `LANGCHAIN_API_KEY`。若用 Supabase 或后端身份验证，请显式传入 `api_key=None`，并将令牌放入 `headers`，否则环境中遗留的变量可能会附加第二份凭据。
* **`messages/partial`**：携带截至当前的完整消息，而不是增量。在每次事件中替换已渲染的文本，不能追加，否则输出会重复。

### 流式更新 Streamlit 聊天界面 {#stream-into-a-streamlit-chat}

此应用给每个浏览器会话保留一个线程，每有事件到达，就重写助手的消息气泡：

```python app.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os

import streamlit as st
from langgraph_sdk import get_sync_client

ASSISTANT_ID = "research-assistant"


@st.cache_resource
def get_agent_client():
    return get_sync_client(
        url=os.environ["DEPLOYMENT_API_URL"],
        api_key=os.environ["LANGSMITH_API_KEY"],
    )


def text_of(message):
    return "".join(
        block.get("text", "")
        for block in message.get("content", [])
        if block.get("type") == "text"
    )


client = get_agent_client()

if "thread_id" not in st.session_state:
    st.session_state.thread_id = client.threads.create()["thread_id"]
    st.session_state.history = []

for role, text in st.session_state.history:
    st.chat_message(role).markdown(text)

if prompt := st.chat_input("Message the agent"):
    st.session_state.history.append(("user", prompt))
    st.chat_message("user").markdown(prompt)

    with st.chat_message("assistant"):
        placeholder = st.empty()
        answer = ""
        for chunk in client.runs.stream(
            st.session_state.thread_id,
            ASSISTANT_ID,
            input={"messages": [{"role": "user", "content": prompt}]},
            stream_mode="messages",
        ):
            if chunk.event != "messages/partial":
                continue
            for message in chunk.data:
                if message.get("type") == "ai":
                    answer = text_of(message)
                    placeholder.markdown(answer)  # [!code highlight]

    st.session_state.history.append(("assistant", answer))
```

高亮行会在每次事件到达时替换气泡内容。如果在这里追加，就会出现重复文本，因为每个事件都会从头返回整条消息。

`text_of` 读取内容块，而不是纯字符串。智能体消息是带类型的内容块列表，因此前端如果把 `message["content"]` 当作文本，就无法渲染。Web SDK 会将每个事件反序列化为带 `text` 访问器的消息对象，所以前面的 React 示例能读取 `message.text`。LangGraph SDK 返回普通字典，因此 Python 前端要自己提取文本。

Gradio 和 Dash 使用相同的客户端和循环。将 Streamlit 占位组件换成各自的流式组件即可：Gradio 的 `gr.ChatInterface` 使用生成器函数，Dash 则使用 `dcc.Interval` 回调。

## 另请参阅 {#see-also}

* [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)：配置调用者如何通过部署的身份验证。
* [前端概览](https://docs.langchain.com/oss/python/langchain/frontend/overview.md)：消息渲染、工具调用、中断和生成式界面模式。
* [连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)：在界面中处理凭据授权中断。
* [MCP 端点](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md)：将智能体提供给 MCP 客户端作为工具，而不直接调用 API。
* [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)：从 Slack 或自有 HTTP 服务访问智能体。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-custom-frontend.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
