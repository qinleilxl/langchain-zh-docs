---
title: "Azure Logic Apps integration"
titleZh: "Azure Logic Apps 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/azure_logic_apps"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Azure Logic Apps。"
integration:
  name: Azure Logic Apps
  pypi: langchain-azure-ai
---

# Azure Logic Apps 集成



本页介绍 `langchain_azure_ai.tools` 提供的 Azure Logic Apps 集成。

Azure Logic Apps 是一项用于自动化工作流和业务流程的云服务。可以通过 `AzureLogicAppTool` 从 LangChain 智能体调用预先配置的 Logic App 工作流，以实现自动化、发送通知、同步数据或编排多步骤流程。

## 概览 {#overview}

`AzureLogicAppTool` 让智能体向指定名称的触发器发送 JSON 载荷，以启动 Azure Logic Apps 工作流。它可自动执行发邮件、处理数据、调用 API 等任务，也可用于集成其他 Azure 服务或第三方服务。

常见用途：

1. **邮件通知**：通过 Logic App 发送提醒和通知。
2. **数据同步**：在系统之间同步数据。
3. **订单处理**：触发订单履行工作流。
4. **API 集成**：通过 Logic Apps 调用外部 API。
5. **审批工作流**：启动审批流程。
6. **数据转换**：处理和转换数据。
7. **多步骤自动化**：编排复杂的业务流程。

## 配置 {#setup}

安装集成包并配置 Azure 凭据。

### 安装 {#installation}

安装软件包时指定 `tools` 可选依赖：

```bash pip
pip install -U "langchain-azure-ai[tools]"
```
```bash uv
uv add "langchain-azure-ai[tools]"
```

此选项会安装所需的 `azure-mgmt-logic` 依赖项。

### 前置条件 {#prerequisites}

使用此工具前，需要准备：

1. 一个 Azure 订阅。
2. 一个至少具有一个 HTTP 请求触发器的 Azure Logic App。
3. 订阅 ID、资源组名称、Logic App 名称和触发器名称。

### 凭据 {#credentials}

该工具默认使用 `DefaultAzureCredential()`，支持环境变量、托管标识和交互式登录等多种身份验证方式。

```python Initialize credential icon="shield-lock"
from azure.identity import DefaultAzureCredential

credential = DefaultAzureCredential()
```

也可以显式传入指定的凭据：

```python
from azure.identity import ManagedIdentityCredential

credential = ManagedIdentityCredential()
```

## 基本用法 {#basic-usage}

### 实例化工具 {#instantiate-the-tool}

```python Initialize tool icon="arrows-shuffle"
from langchain_azure_ai.tools import AzureLogicAppTool

tool = AzureLogicAppTool(
    subscription_id="<your-subscription-id>",
    resource_group="<your-resource-group>",
    logic_app_name="<your-logic-app-name>",
    trigger_name="<your-trigger-name>",
)
```

### 调用工具 {#invoke-the-tool}

```python
import json

# Simple text input
result = tool.invoke("Send an email notification")
print(result)

# JSON payload input
payload = {
    "email": "user@example.com",
    "subject": "Test Email",
    "message": "This is a test message from a Logic App trigger."
}
result = tool.invoke(json.dumps(payload))
print(result)
```

## 与智能体搭配使用 {#use-with-an-agent}

将工具传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。

```python Agent with Logic Apps icon="robot"
from azure.identity import DefaultAzureCredential
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_azure_ai.tools import AzureLogicAppTool

credential = DefaultAzureCredential()
tool = AzureLogicAppTool(
    subscription_id="<your-subscription-id>",
    resource_group="<your-resource-group>",
    logic_app_name="notification-workflow",
    trigger_name="manual_trigger",
    credential=credential,
)

agent = create_agent(
    model=init_chat_model("azure_ai:gpt-4.1", credential=credential),
    tools=[tool],
    system_prompt=(
        "You are a workflow automation assistant. Use the Logic Apps tool to trigger "
        "workflows for sending notifications, processing data, or integrating with "
        "other services when users request automation tasks."
    ),
)
```

## 配置项 {#configuration}

### 参数 {#parameters}


<details>
<summary>配置选项</summary>

**`subscription_id`**（类型：`str`；必填）

托管 Logic Apps 的 Azure 订阅 ID。


**`resource_group`**（类型：`str`；必填）

部署该 Logic App 的 Azure 资源组名称。


**`logic_app_name`**（类型：`str`；必填）

要调用的 Logic App 工作流名称。


**`trigger_name`**（类型：`str`；必填）

要调用的 Logic App 触发器名称。对于基于 HTTP 请求的触发器，一般为 `manual_trigger` 或 `http_request`。


**`credential`**（类型：`TokenCredential | None`；默认值：`None`）

用于身份验证的可选 Azure 凭据。设为 `None` 时使用 `DefaultAzureCredential()`。可以是任何 Azure SDK 凭据，例如 `ManagedIdentityCredential` 或 `ClientSecretCredential`。


**`name`**（类型：`str`；默认值：`azure_logic_app_tool`）

工具名称。可针对不同的 Logic App 或用途自定义。


**`description`**（类型：`str`）

用于说明工具的用途。可自定义描述，帮助智能体判断何时使用此 Logic App。


</details>


## 输入格式 {#input-format}

工具接受两种输入：

1. **纯文本**：自动转换成带有 `input` 键的 JSON。
2. **JSON 字符串**：解析后原样发给 Logic App 触发器。

### 示例 {#examples}

```python
# Plain text input
tool.invoke("Process this order")
# Sent as: {"input": "Process this order"}

# JSON payload
import json
payload = {
    "orderId": "12345",
    "customerEmail": "customer@example.com",
    "items": ["item1", "item2"]
}
tool.invoke(json.dumps(payload))
```

## 响应格式 {#response-format}

工具返回 JSON 响应，表示调用成功或失败：

```json
{
  "result": "Successfully invoked <logic-app-name>."
}
```

出错时则返回：

```json
{
  "error": "Error invoking <logic-app-name> (HTTP_STATUS): ERROR_DETAILS"
}
```

## API 参考 {#api-reference}

```python
from langchain_azure_ai.tools import AzureLogicAppTool
```
