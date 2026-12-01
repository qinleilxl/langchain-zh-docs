---
title: "Tavily map integration"
titleZh: "Tavily Map 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/tavily_map"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Tavily Map 工具。"
integration:
  name: Tavily map
  pypi: langchain-tavily
---

# Tavily Map 工具集成



[Tavily](https://tavily.com) 是专为 AI 智能体（大语言模型）打造的搜索引擎，可快速提供实时、准确且符合事实的结果。Tavily 的 [Map](https://docs.tavily.com/documentation/api-reference/endpoint/map) 端点可遍历网站并返回发现的 URL 列表，而不提取页面内容，适合了解网站结构或在大型网站中定位特定网页。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/tools/tavily_map) | 版本 |
|:---------------------------------------------------------------|:-----------------------------------------------------------------| :---: | :---: | :---: |
| [`TavilyMap`](https://reference.langchain.com/python/langchain-tavily/tavily_map/TavilyMap) | [`langchain-tavily`](https://reference.langchain.com/python/langchain-tavily/) | ✅ | ✅  |  ![PyPI 版本](https://img.shields.io/pypi/v/langchain-tavily?style=flat-square&label=%20) |

### 工具功能 {#tool-features}

| [返回制品](/oss/langchain/tools) | 原生异步 | 返回数据 | 价格 |
| :---: | :---: |:--------------------------------------------------------:| :---: |
| ❌ | ✅ | 发现的 URL 列表 | 每月 1,000 免费额度 |

## 配置 {#setup}

此集成包含在 `langchain-tavily` 软件包中。

```python
pip install -qU langchain-tavily
```

### 凭据 {#credentials}

还需要设置 Tavily API 密钥。可在 [Tavily 登录页](https://app.tavily.com/sign-in)创建账户并获取密钥。

```python
import getpass
import os

if not os.environ.get("TAVILY_API_KEY"):
    os.environ["TAVILY_API_KEY"] = getpass.getpass("Tavily API key:\n")
```

## 实例化 {#instantiation}

实例化时，该工具接受以下参数：

- `max_depth`（可选，int）：从起始 URL 出发的最大跳转次数，默认为 1。
- `max_breadth`（可选，int）：每层最多返回的 URL 数量，默认为 20。
- `limit`（可选，int）：最多返回的 URL 总数，默认为 50。
- `instructions`（可选，str）：引导网站遍历的自然语言指令。
- `select_paths`（可选，list[str]）：只包含路径匹配这些正则表达式的 URL。
- `select_domains`（可选，list[str]）：只包含域名匹配这些正则表达式的 URL。
- `exclude_paths`（可选，list[str]）：跳过路径匹配这些正则表达式的 URL。
- `exclude_domains`（可选，list[str]）：跳过域名匹配这些正则表达式的 URL。
- `allow_external`（可选，bool）：允许遍历外部链接。

所有可用参数见 [Tavily Map API 文档](https://docs.tavily.com/documentation/api-reference/endpoint/map)。

```python
from langchain_tavily import TavilyMap

tool = TavilyMap(
    max_depth=1,
    max_breadth=20,
    limit=50,
    # allow_external=False,
)
```

## 调用 {#invocation}

### [传入参数直接调用](/oss/langchain/tools) {#invoke-directly-with-args}

调用 Tavily Map 工具时可传入以下参数：

- `url`（必填）：开始遍历的起始 URL。
- 以下参数也可在调用时设置：`instructions`、`select_paths`、`select_domains`、`exclude_paths`、`exclude_domains` 和 `allow_external`。

注意：智能体可以动态设置可选参数。如果在实例化时设置了某个参数，并在调用时传入不同的值，工具将采用调用时的值。

```python
tool.invoke({"url": "https://docs.tavily.com"})
```

```json
{
  "base_url": "https://docs.tavily.com",
  "results": [
    "https://docs.tavily.com/",
    "https://docs.tavily.com/changelog",
    "https://docs.tavily.com/welcome",
    "https://docs.tavily.com/documentation/mcp",
    "https://docs.tavily.com/documentation/about",
  ],
  "response_time": 0.37
}
```

### [使用 ToolCall 调用](/oss/langchain/tools) {#invoke-with-toolcall}

也可以用模型生成的 ToolCall 调用工具，此时会返回 ToolMessage：

```python
model_generated_tool_call = {
    "args": {"url": "https://docs.tavily.com", "instructions": "Find API reference pages"},
    "id": "1",
    "name": "tavily_map",
    "type": "tool_call",
}
tool_msg = tool.invoke(model_generated_tool_call)

print(tool_msg.content[:400])
```

## 在智能体中使用 {#use-within-an-agent}

将网站遍历工具绑定到模型，即可在智能体中直接使用。智能体可以动态设置指令和筛选条件，查找所需的 URL。

**按模型提供商选择示例**

<details>
<summary>OpenAI</summary>

👉 阅读 [OpenAI 聊天模型集成文档](/oss/python/integrations/chat/openai/)。
```bash pip
pip install -U "langchain[openai]"
```

```bash uv
uv add "langchain[openai]"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["OPENAI_API_KEY"] = "sk-..."

model = init_chat_model("gpt-6.1-sol")
```
```python 模型类
import os
from langchain_openai import ChatOpenAI

os.environ["OPENAI_API_KEY"] = "sk-..."

model = ChatOpenAI(model="gpt-6.1-sol")
```

</details>


<details>
<summary>Anthropic</summary>

👉 阅读 [Anthropic 聊天模型集成文档](/oss/python/integrations/chat/anthropic/)。
```bash pip
pip install -U "langchain[anthropic]"
```

```bash uv
uv add "langchain[anthropic]"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["ANTHROPIC_API_KEY"] = "sk-..."

model = init_chat_model("claude-sonnet-4-6")
```
```python 模型类
import os
from langchain_anthropic import ChatAnthropic

os.environ["ANTHROPIC_API_KEY"] = "sk-..."

model = ChatAnthropic(model="claude-sonnet-4-6")
```

</details>


<details>
<summary>Azure</summary>

👉 阅读 [Azure 聊天模型集成文档](/oss/python/integrations/chat/azure_chat_openai/)。
```bash pip
pip install -U "langchain[openai]"
```

```bash uv
uv add "langchain[openai]"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["AZURE_OPENAI_API_KEY"] = "..."
os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"

model = init_chat_model(
    "azure_openai:gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)
```
```python 模型类
import os
from langchain_openai import AzureChatOpenAI

os.environ["AZURE_OPENAI_API_KEY"] = "..."
os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"

model = AzureChatOpenAI(
    model="gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]
)
```

</details>


<details>
<summary>Google Gemini</summary>

👉 阅读 [Google GenAI 聊天模型集成文档](/oss/python/integrations/chat/google_generative_ai/)。
```bash pip
pip install -U "langchain[google-genai]"
```

```bash uv
uv add "langchain[google-genai]"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["GOOGLE_API_KEY"] = "..."

model = init_chat_model("google_genai:gemini-4-hydrogen")
```
```python 模型类
import os
from langchain_google_genai import ChatGoogleGenerativeAI

os.environ["GOOGLE_API_KEY"] = "..."

model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
```

</details>


<details>
<summary>AWS Bedrock</summary>

👉 阅读 [AWS Bedrock 聊天模型集成文档](/oss/python/integrations/chat/bedrock/)。
```bash pip
pip install -U "langchain[aws]"
```

```bash uv
uv add "langchain[aws]"
```

```python init_chat_model
from langchain.chat_models import init_chat_model

# Follow the steps here to configure your credentials:
# https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html

model = init_chat_model(
    "us.anthropic.claude-sonnet-4-6",
    model_provider="bedrock_converse",
)
```
```python 模型类
from langchain_aws import ChatBedrock

model = ChatBedrock(model="us.anthropic.claude-sonnet-4-6")
```

</details>


<details>
<summary>HuggingFace</summary>

👉 阅读 [HuggingFace 聊天模型集成文档](/oss/python/integrations/chat/huggingface/)。
```bash pip
pip install -U "langchain[huggingface]"
```

```bash uv
uv add "langchain[huggingface]"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."

model = init_chat_model(
    "microsoft/Phi-3-mini-4k-instruct",
    model_provider="huggingface",
    temperature=0.7,
    max_tokens=1024,
)
```

```python 模型类
import os
from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint

os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."

llm = HuggingFaceEndpoint(
    repo_id="microsoft/Phi-3-mini-4k-instruct",
    temperature=0.7,
    max_length=1024,
)
model = ChatHuggingFace(llm=llm)
```

</details>


<details>
<summary>OpenRouter</summary>

👉 阅读 [OpenRouter 聊天模型集成文档](/oss/python/integrations/chat/openrouter/)。
```bash pip
pip install -U "langchain-openrouter"
```

```bash uv
uv add "langchain-openrouter"
```

```python init_chat_model
import os
from langchain.chat_models import init_chat_model

os.environ["OPENROUTER_API_KEY"] = "sk-..."

model = init_chat_model(
    "auto",
    model_provider="openrouter",
)
```
```python 模型类
import os
from langchain_openrouter import ChatOpenRouter

os.environ["OPENROUTER_API_KEY"] = "sk-..."

model = ChatOpenRouter(model="auto")
```

</details>


```python
if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("OPENAI_API_KEY:\n")
```

```python
from langchain.chat_models import init_chat_model

model = init_chat_model(model="gpt-6.1-sol", model_provider="openai", temperature=0)
```

```python
from langchain_tavily import TavilyMap
from langchain.agents import create_agent


tavily_map_tool = TavilyMap(max_depth=2, max_breadth=20, limit=30)

agent = create_agent(model, [tavily_map_tool])

user_input = "Map https://docs.tavily.com and list URLs that look like API reference pages."

stream = agent.stream_events({"messages": user_input}, version="v3")
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

---

## API 参考 {#api-reference}

有关 Tavily Map API 的全部功能与配置，请参阅 [Map API 参考](https://docs.tavily.com/documentation/api-reference/endpoint/map)。
