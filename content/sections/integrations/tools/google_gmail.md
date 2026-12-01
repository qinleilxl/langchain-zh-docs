---
title: "Gmail toolkit integration"
titleZh: "Gmail 工具包集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/google_gmail"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Gmail 工具包。"
integration:
  name: Gmail toolkit
  pypi: langchain-google-community
---

# Gmail 工具包集成



本页介绍如何开始使用 Gmail [工具包](/oss/integrations/tools/google_gmail)。该工具包与 Gmail API 交互，可读取邮件、起草和发送邮件等。有关 `GmailToolkit` 全部功能与配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-community/gmail/toolkit/GmailToolkit)。

## 配置 {#setup}

使用该工具包前，需要按照 [Gmail API 文档](https://developers.google.com/gmail/api/quickstart/python#authorize_credentials_for_a_desktop_application)的说明设置凭据。下载 `credentials.json` 文件后，即可开始使用 Gmail API。

### 安装 {#installation}

此工具包包含在 `langchain-google-community` 软件包中。安装时需要启用 `gmail` 可选依赖：

```python
pip install -qU langchain-google-community\[gmail\]
```

若要自动追踪各个工具，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
```

## 实例化 {#instantiation}

工具包默认读取本地的 `credentials.json` 文件。也可手动提供 `Credentials` 对象。

```python
from langchain_google_community import GmailToolkit

toolkit = GmailToolkit()
```

### 自定义身份验证 {#customizing-authentication}

工具包在内部使用以下方法创建 `googleapi` 资源。
如需更细致地控制身份验证，也可以手动创建 `googleapi` 资源。

```python
from langchain_google_community.gmail.utils import (
    build_resource_service,
    get_google_credentials,
)

# Can review scopes here https://developers.google.com/gmail/api/auth/scopes
# For instance, readonly scope is 'https://www.googleapis.com/auth/gmail.readonly'
credentials = get_google_credentials(
    token_file="token.json",
    scopes=["https://mail.google.com/"],
    client_secrets_file="credentials.json",
)
api_resource = build_resource_service(credentials=credentials)
toolkit = GmailToolkit(api_resource=api_resource)
```

## 工具 {#tools}

查看可用工具：

```python
tools = toolkit.get_tools()
tools
```

```text
[GmailCreateDraft(api_resource=<googleapiclient.discovery.Resource object at 0x1094509d0>),
 GmailSendMessage(api_resource=<googleapiclient.discovery.Resource object at 0x1094509d0>),
 GmailSearch(api_resource=<googleapiclient.discovery.Resource object at 0x1094509d0>),
 GmailGetMessage(api_resource=<googleapiclient.discovery.Resource object at 0x1094509d0>),
 GmailGetThread(api_resource=<googleapiclient.discovery.Resource object at 0x1094509d0>)]
```

- [GmailCreateDraft](https://reference.langchain.com/python/langchain-google-community/gmail/create_draft/GmailCreateDraft)
- [GmailSendMessage](https://reference.langchain.com/python/langchain-google-community/gmail/send_message/GmailSendMessage)
- [GmailSearch](https://reference.langchain.com/python/langchain-google-community/gmail/search/GmailSearch)
- [GmailGetMessage](https://reference.langchain.com/python/langchain-google-community/gmail/get_message/GmailGetMessage)
- [GmailGetThread](https://reference.langchain.com/python/langchain-google-community/gmail/get_thread/GmailGetThread)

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
example_query = "Draft an email to fake@fake.com thanking them for coffee."

stream = agent_executor.stream_events(
    {"messages": [("user", example_query)]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

```text
================================ Human Message =================================

Draft an email to fake@fake.com thanking them for coffee.
================================== Ai Message ==================================
Tool Calls:
  create_gmail_draft (call_slGkYKZKA6h3Mf1CraUBzs6M)
 Call ID: call_slGkYKZKA6h3Mf1CraUBzs6M
  Args:
    message: Dear Fake,

I wanted to take a moment to thank you for the coffee yesterday. It was a pleasure catching up with you. Let's do it again soon!

Best regards,
[Your Name]
    to: ['fake@fake.com']
    subject: Thank You for the Coffee
================================= Tool Message =================================
Name: create_gmail_draft

Draft created. Draft Id: r-7233782721440261513
================================== Ai Message ==================================

I have drafted an email to fake@fake.com thanking them for the coffee. You can review and send it from your email draft with the subject "Thank You for the Coffee".
```

---

## API 参考 {#api-reference}

有关 `GmailToolkit` 全部功能与配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-community/gmail/toolkit/GmailToolkit)。
