---
title: "Amazon Bedrock agentcore browser integration"
titleZh: "Amazon Bedrock AgentCore Browser 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/bedrock_agentcore_browser"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Amazon Bedrock AgentCore Browser 工具。"
integration:
  name: BrowserToolkit
  pypi: langchain-aws
---

# Amazon Bedrock AgentCore Browser 集成


[Amazon Bedrock AgentCore Browser](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-tool.html) 可让智能体通过托管的 Chrome 浏览器与网页交互。智能体可以在安全的托管环境中访问网站、提取内容、填写表单、点击元素和截取屏幕。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](/oss/javascript/integrations/tools) | 版本 |
|:------|:--------|:------------:|:---------------------------------------------------------------:|:--------:|
| [`BrowserToolkit`](https://github.com/langchain-ai/langchain-aws/tree/main/libs/aws/langchain_aws/tools) | [`langchain-aws`](https://pypi.org/project/langchain-aws/) | ❌ | ❌ | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-aws?style=flat-square&label=%20) |

### 工具功能 {#tool-features}

| [返回制品](/oss/langchain/tools) | 原生异步 | 支持浏览器交互 | 价格 |
|:-----------------------------------------------:|:------------:|:----------------------------:|:-------:|
| ✅ | ✅ | ✅ | 按用量付费（AWS） |

### 可用工具 {#available-tools}

工具包提供多种浏览器自动化工具：

| 工具 | 说明 |
|:-----|:------------|
| `navigate_browser` | 前往指定 URL |
| `click_element` | 使用 CSS 选择器点击元素 |
| `type_text` | 向输入字段输入文本 |
| `extract_text` | 提取页面的全部文本内容 |
| `extract_hyperlinks` | 提取页面的全部超链接 |
| `get_elements` | 获取与 CSS 选择器匹配的元素 |
| `current_webpage` | 获取当前页面的 URL 和标题 |
| `navigate_back` | 返回上一页 |
| `take_screenshot` | 截取页面图像 |
| `scroll_page` | 向指定方向滚动页面 |
| `wait_for_element` | 等待元素出现 |

## 配置 {#setup}

此集成包含在 `langchain-aws` 软件包中。还需要 `playwright` 和 `beautifulsoup4`，分别用于浏览器自动化和 HTML 解析。

```bash pip
pip install -U langchain-aws bedrock-agentcore playwright beautifulsoup4
playwright install chromium
```
```bash uv
uv add langchain-aws bedrock-agentcore playwright beautifulsoup4
playwright install chromium
```

### 凭据 {#credentials}

需要为 AWS 凭据配置使用 Bedrock AgentCore Browser 的权限。所需 IAM 权限见 [Amazon Bedrock AgentCore 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)。

还可以选择配置 LangSmith，以获得更好的可观测性：

```python
import os

os.environ["LANGSMITH_API_KEY"] = "your-api-key"
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

工具包通过工厂函数创建。最简单的用法只需提供 AWS 区域：

```python
from langchain_aws.tools import create_browser_toolkit

# Create toolkit and get tools
toolkit, browser_tools = create_browser_toolkit(region="us-west-2")
```

该工厂函数还接受用于[代理配置](#proxy-configuration)、[浏览器扩展](#browser-extensions)和[浏览器配置文件](#browser-profiles)的可选参数。详情见下文。

## 代理配置 {#proxy-configuration}

通过 `proxy_configuration` 参数，让浏览器流量经过外部代理。可用于地理定位、轮换 IP 或访问受地区限制的内容。

```python
from langchain_aws.tools import create_browser_toolkit

toolkit, browser_tools = create_browser_toolkit(
    region="us-west-2",
    proxy_configuration={
        "proxies": [{
            "externalProxy": {
                "server": "proxy.example.com",
                "port": 8080,
                "credentials": {
                    "basicAuth": {
                        "secretArn": "arn:aws:secretsmanager:us-west-2:123456789012:secret:proxy-creds"
                    }
                },
            }
        }],
    },
)
```

`proxy_configuration` 参数接受 `bedrock-agentcore` 的 `ProxyConfiguration` 数据类，也接受等效字典。字典需包含 `proxies`，并可包含可选键 `bypass`。代理凭据安全地存储在 AWS Secrets Manager 中。

详情参见 [AWS 浏览器代理文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-proxies.html)。

## 浏览器扩展 {#browser-extensions}

通过 `extensions` 参数，从 S3 将浏览器扩展加载到托管的浏览器会话。扩展以 ZIP 文件打包，存放在 S3 存储桶中。

```python
from langchain_aws.tools import create_browser_toolkit

toolkit, browser_tools = create_browser_toolkit(
    region="us-west-2",
    extensions=[{
        "location": {
            "s3": {"bucket": "my-extensions-bucket", "prefix": "my-extension.zip"}
        }
    }],
)
```

`extensions` 参数接受由 `BrowserExtension` 数据类或等效字典组成的列表，每项均包含 S3 `location`，指定存储桶和前缀。

详情参见 [AWS 浏览器扩展文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-extensions.html)。

## 浏览器配置文件 {#browser-profiles}

可以使用 `profile_configuration` 参数在不同会话之间保留浏览器状态，包括 Cookie、本地存储和缓存数据。智能体因此可从中断处继续，无需重新验证身份，也不会丢失上下文。

通过 AWS CLI 或 Boto3 创建配置文件，再传入返回的配置文件 ID：

```python
from langchain_aws.tools import create_browser_toolkit

toolkit, browser_tools = create_browser_toolkit(
    region="us-west-2",
    profile_configuration={
        "profileIdentifier": "my_profile-AbC1234567"
    },
)
```

`profile_configuration` 参数接受 `bedrock-agentcore` 的 `ProfileConfiguration` 数据类，也接受带有 `profileIdentifier` 键的等效字典。配置文件 ID 的格式为 `<name>-<10-char-suffix>`，通过 Bedrock AgentCore 控制平面 API 创建配置文件时返回。

详情参见 [AWS 浏览器配置文件文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-profiles.html)。

## 组合配置项 {#combining-configuration-options}

可以同时使用这三个配置项：

```python
from langchain_aws.tools import create_browser_toolkit

toolkit, browser_tools = create_browser_toolkit(
    region="us-west-2",
    proxy_configuration={
        "proxies": [{
            "externalProxy": {
                "server": "proxy.example.com",
                "port": 8080,
                "credentials": {
                    "basicAuth": {
                        "secretArn": "arn:aws:secretsmanager:us-west-2:123456789012:secret:proxy-creds"
                    }
                },
            }
        }],
    },
    extensions=[{
        "location": {
            "s3": {"bucket": "my-extensions-bucket", "prefix": "my-extension.zip"}
        }
    }],
    profile_configuration={
        "profileIdentifier": "my_profile-AbC1234567"
    },
)
```

## 调用 {#invocation}

### 直接使用工具 {#direct-tool-usage}

获取所需工具并调用：

```python
# Get tools by name
tools_by_name = toolkit.get_tools_by_name()

# Navigate to a URL (requires config with thread_id)
config = {"configurable": {"thread_id": "session-123"}}

result = tools_by_name["navigate_browser"].invoke(
    {"url": "https://example.com"},
    config=config
)
print(result)

# Extract text from the page
text = tools_by_name["extract_text"].invoke({}, config=config)
print(text)
```

### 在智能体中使用 {#use-within-an-agent}

```python
import asyncio
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_aws.tools import create_browser_toolkit

async def main():
    # Create toolkit
    toolkit, browser_tools = create_browser_toolkit(region="us-west-2")

    # Initialize chat model
    llm = init_chat_model(
        "us.anthropic.claude-sonnet-4-20250514-v1:0",
        model_provider="bedrock_converse",
    )

    # Create agent with browser tools
    agent = create_agent(
        model=llm,
        tools=browser_tools,
    )

    # Create config with thread_id for session isolation
    config = {"configurable": {"thread_id": "research-session"}}

    # Run the agent
    result = await agent.ainvoke(
        {"messages": [{
            "role": "user",
            "content": "Navigate to https://example.com and tell me the main heading"
        }]},
        config=config
    )
    print(result["messages"][-1].content)

    # Clean up when done
    await toolkit.cleanup()

asyncio.run(main())
```

## 按会话线程隔离 {#thread-based-session-isolation}

工具包为每个 `thread_id` 维护单独的浏览器会话，因此可以并发使用而互不干扰：

```python
# Each thread gets its own browser session
config_user1 = {"configurable": {"thread_id": "user-1"}}
config_user2 = {"configurable": {"thread_id": "user-2"}}

# User 1 navigates to site A
tools_by_name["navigate_browser"].invoke(
    {"url": "https://site-a.com"},
    config=config_user1
)

# User 2 navigates to site B (different browser session)
tools_by_name["navigate_browser"].invoke(
    {"url": "https://site-b.com"},
    config=config_user2
)
```

## 浏览器操作 {#browser-actions}

### 页面导航 {#navigation}

```python
config = {"configurable": {"thread_id": "session-123"}}

# Navigate to URL
tools_by_name["navigate_browser"].invoke({"url": "https://example.com"}, config=config)

# Go back
tools_by_name["navigate_back"].invoke({}, config=config)

# Get current page info
current = tools_by_name["current_webpage"].invoke({}, config=config)
print(current)  # URL and title
```

### 与元素交互 {#interacting-with-elements}

```python
# Click an element
tools_by_name["click_element"].invoke({"selector": "#submit-button"}, config=config)

# Type into an input field
tools_by_name["type_text"].invoke({
    "selector": "input[name='search']",
    "text": "search query"
}, config=config)

# Wait for element to appear
tools_by_name["wait_for_element"].invoke({
    "selector": ".results",
    "timeout": 10000,  # 10 seconds
    "state": "visible"
}, config=config)
```

### 提取内容 {#extracting-content}

```python
# Extract all text
text = tools_by_name["extract_text"].invoke({}, config=config)

# Extract all hyperlinks
links = tools_by_name["extract_hyperlinks"].invoke({}, config=config)

# Get specific elements
elements = tools_by_name["get_elements"].invoke(
    {"selector": "article h2"},
    config=config
)
```

### 截图和滚动 {#screenshots-and-scrolling}

```python
# Take screenshot of visible viewport (returns base64 image)
screenshot = tools_by_name["take_screenshot"].invoke(
    {"capture_type": "viewport"},
    config=config
)

# Take screenshot of entire scrollable page
full_screenshot = tools_by_name["take_screenshot"].invoke(
    {"capture_type": "full_page"},
    config=config
)

# Scroll the page
tools_by_name["scroll_page"].invoke({
    "direction": "down",
    "amount": 500  # pixels
}, config=config)
```

## 清理会话 {#session-cleanup}

使用完毕后务必清理浏览器会话，释放资源：

```python
# Clean up all browser sessions
await toolkit.cleanup()
```

> **注意：**`create_browser_toolkit()` 是同步函数，但 `cleanup()` 是异步方法，必须使用 await 等待。

## 并发保护 {#concurrency-protection}

工具包内置并发保护。每个浏览器会话都绑定到特定的 `thread_id`。尝试访问已在使用中的同一会话会引发 `RuntimeError`。并发操作时请使用不同的 `thread_id`。

```python
# Good: Different thread IDs for concurrent operations
config_a = {"configurable": {"thread_id": "task-a"}}
config_b = {"configurable": {"thread_id": "task-b"}}

# These can run concurrently without conflicts
await asyncio.gather(
    agent.ainvoke({"messages": [...]}, config=config_a),
    agent.ainvoke({"messages": [...]}, config=config_b),
)
```

---

## API 参考 {#api-reference}

有关全部功能和配置的详细说明，请参阅：

- [langchain-aws API 参考](https://reference.langchain.com/python/langchain-aws)
- [Amazon Bedrock AgentCore 文档](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [浏览器代理](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-proxies.html)
- [浏览器扩展](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-extensions.html)
- [浏览器配置文件](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-profiles.html)
