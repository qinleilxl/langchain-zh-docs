---
title: "Google calendar toolkit integration"
titleZh: "Google Calendar 工具包集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/google_calendar"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Calendar 工具包。"
integration:
  name: Google calendar toolkit
  pypi: langchain-google-community
---

# Google Calendar 工具包集成



> [Google Calendar](https://workspace.google.com/intl/en-419/products/calendar/) 是 Google Workspace 中用于安排日程和活动的产品。用户可以在这个云端日历中创建、编辑和删除活动，也可以和他人共享日历。

## 概览 {#overview}

本笔记本介绍如何开始使用 Google Calendar 工具包。该工具包通过 Google Calendar API 在日历中执行各类操作，包括：

- 创建活动。
- 搜索活动。
- 更新活动。
- 在不同日历之间移动活动。
- 删除活动。
- 列出活动。

## 配置 {#setup}

使用此工具包需要：

1. 拥有一个可以使用 Google Calendar 的 Google 账户。
2. 按照 [Google Calendar API 文档](https://developers.google.com/calendar/api/quickstart/python#authorize_credentials_for_a_desktop_application)的说明设置凭据。下载 `credentials.json` 文件后，即可开始使用 Google Calendar API。

若要自动追踪各个工具，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

### 安装 {#installation}

此工具包包含在 [langchain-google](https://github.com/langchain-ai/langchain-google) 仓库的 `langchain-google-community` 软件包中。安装时需要启用 `calendar` 可选依赖：

```python
pip install -qU langchain-google-community\[calendar\]
```

## 实例化 {#instantiation}

工具包默认读取本地的 `credentials.json` 文件。也可手动提供 `Credentials` 对象。

```python
from langchain_google_community import CalendarToolkit

toolkit = CalendarToolkit()
```

### 自定义身份验证 {#customizing-authentication}

工具包在内部使用以下方法创建 `googleapi` 资源。如需更细致地控制身份验证，也可手动创建 `googleapi` 资源。

```python
from langchain_google_community import CalendarToolkit
from langchain_google_community.calendar.utils import (
    build_resource_service,
    get_google_credentials,
)

# Can review scopes here: https://developers.google.com/calendar/api/auth
# For instance, readonly scope is https://www.googleapis.com/auth/calendar.readonly
credentials = get_google_credentials(
    token_file="token.json",
    scopes=["https://www.googleapis.com/auth/calendar"],
    client_secrets_file="credentials.json",
)

api_resource = build_resource_service(credentials=credentials)
toolkit = CalendarToolkit(api_resource=api_resource)
```

## 工具 {#tools}

查看可用工具：

```python
tools = toolkit.get_tools()
tools
```

```text
[CalendarCreateEvent(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 CalendarSearchEvents(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 CalendarUpdateEvent(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 GetCalendarsInfo(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 CalendarMoveEvent(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 CalendarDeleteEvent(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>),
 GetCurrentDatetime(api_resource=<googleapiclient.discovery.Resource object at 0x10ad13fb0>)]
```

- [CalendarCreateEvent](https://reference.langchain.com/python/langchain-google-community/calendar/create_event/CalendarCreateEvent)
- [CalendarSearchEvents](https://reference.langchain.com/python/langchain-google-community/calendar/search_events/CalendarSearchEvents)
- [CalendarUpdateEvent](https://reference.langchain.com/python/langchain-google-community/calendar/update_event/CalendarUpdateEvent)
- [GetCalendarsInfo](https://reference.langchain.com/python/langchain-google-community/calendar/get_calendars_info/GetCalendarsInfo)
- [CalendarMoveEvent](https://reference.langchain.com/python/langchain-google-community/calendar/move_event/CalendarMoveEvent)
- [CalendarDeleteEvent](https://reference.langchain.com/python/langchain-google-community/calendar/delete_event/CalendarDeleteEvent)
- [GetCurrentDatetime](https://reference.langchain.com/python/langchain-google-community/calendar/current_datetime/GetCurrentDatetime)

## 调用 {#invocation}

### [传入参数直接调用](/oss/langchain/tools#create-tools) {#invoke-directly-with-args}

可将所需参数作为字典传入，直接调用工具。以下示例使用 `CalendarCreateEvent` 工具创建新活动。

```python
from langchain_google_community.calendar.create_event import CalendarCreateEvent

tool = CalendarCreateEvent()
tool.invoke(
    {
        "summary": "Calculus exam",
        "start_datetime": "2025-07-11 11:00:00",
        "end_datetime": "2025-07-11 13:00:00",
        "timezone": "America/Mexico_City",
        "location": "UAM Cuajimalpa",
        "description": "Event created from the LangChain toolkit",
        "reminders": [{"method": "popup", "minutes": 60}],
        "conference_data": True,
        "color_id": "5",
    }
)
```

```text
'Event created: https://www.google.com/calendar/event?eid=amoxdjVsM2UzMW51Yjk2czc4ajhvaGdkcGcgam9yZ2VhbmczM0Bt'
```

## 在智能体中使用 {#use-within-an-agent}

以下示例演示如何将工具包接入[智能体](/oss/langchain/agents)。

需要使用大语言模型或聊天模型：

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
# | output: false
# | echo: false

from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini", temperature=0)
```

```python
from langchain.agents import create_agent


agent_executor = create_agent(llm, tools)
```

```python
example_query = "Create a green event for this afternoon to go for a 30-minute run."

stream = agent_executor.stream_events(
    {"messages": [("user", example_query)]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

```text
================================ Human Message =================================

Create a green event for this afternoon to go for a 30-minute run.
================================== Ai Message ==================================
Tool Calls:
  get_current_datetime (call_drHRRhm6pdvcAuqagONUEKs5)
 Call ID: call_drHRRhm6pdvcAuqagONUEKs5
  Args:
================================= Tool Message =================================
Name: get_current_datetime

Time zone: America/Mexico_City, Date and time: 2025-04-02 19:07:30
================================== Ai Message ==================================
Tool Calls:
  create_calendar_event (call_p60zSVMmmjTy5Ctezzmlb9zD)
 Call ID: call_p60zSVMmmjTy5Ctezzmlb9zD
  Args:
    summary: Run
    start_datetime: 2025-04-02 19:30:00
    end_datetime: 2025-04-02 20:00:00
    timezone: America/Mexico_City
    color_id: 2
================================= Tool Message =================================
Name: create_calendar_event

Event created: https://www.google.com/calendar/event?eid=czZyZHVpcG43ajNiY241dmJmNWwycjE0NWsgam9yZ2VhbmczM0Bt
================================== Ai Message ==================================

I have created a green event for your run this afternoon. You can view it [in Google Calendar](https://www.google.com/calendar/event?eid=czZyZHVpcG43ajNiY241dmJmNWwycjE0NWsgam9yZ2VhbmczM0Bt). Enjoy your run!
```

---

## API 参考 {#api-reference}

- 如需进一步了解 API，请参阅 [Google Calendar API 概览](https://developers.google.com/calendar/api/guides/overview)。
- 有关 Google Calendar 工具包全部功能与配置的详细说明，请参阅 [calendar 文档](https://reference.langchain.com/python/langchain-google-community/calendar)。
