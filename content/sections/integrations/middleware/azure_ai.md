---
title: "Microsoft Foundry middleware integration"
titleZh: "Microsoft Foundry 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/azure_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Azure AI 中间件。"
integration:
  name: Microsoft Foundry middleware
  pypi: langchain-azure-ai
  featured: true
  available: Text moderation, image moderation, prompt shield, protected material, and groundedness
  source: "[`langchain-ai/langchain-azure`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-ai)"
---

# Microsoft Foundry 中间件集成

专为 Microsoft Foundry 和 [Azure AI 内容安全](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)设计的中间件。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

这些中间件类由 `langchain-azure-ai` 包提供，可从 `langchain_azure_ai.agents.middleware` 导入。

> [!INFO]
>
> Azure AI 内容安全中间件目前在上游标记为实验功能。随着 Azure AI 内容安全和 LangChain 中间件支持逐步成熟，相关 API 可能会变化。


## 概览 {#overview}

| 中间件 | 说明 |
|------------|-------------|
| [文本审核](#text-moderation) | 检查输入和输出文本中的有害内容，以及是否命中阻止列表 |
| [图像审核](#image-moderation) | 使用 Azure AI 内容安全的图像分析功能审核输入和输出图像 |
| [提示词防护](#prompt-shield) | 检测直接和间接的提示词注入尝试 |
| [受保护材料](#protected-material) | 检测受著作权或其他措施保护的文本与代码 |
| [事实依据评估](#groundedness) | 对照参考来源评估模型输出，标记疑似幻觉 |

### 功能 {#features}

- 审核有害文本，支持自定义阻止列表。
- 审核以数据 URL 或公开 HTTP(S) URL 提供的图像。
- 使用提示词防护检测提示词注入。
- 检测受保护的文本和代码。
- 对照检索到的上下文，评估生成答案是否有据可依。
- 使用自定义 `context_extractor` 回调，按智能体的状态调整筛查和评估。

## 设置 {#setup}

要使用 Azure AI 内容安全中间件，请安装集成包，配置 Azure AI Foundry 项目端点或 Azure 内容安全端点，并提供身份验证凭据。

### 安装 {#installation}

安装软件包：

```bash pip
pip install -U langchain-azure-ai
```
```bash uv
uv add langchain-azure-ai
```

### 凭据 {#credentials}

进行身份验证时，通过 `credential` 参数传入 `DefaultAzureCredential()` 或 API 密钥字符串。使用 Foundry 项目时，必须使用 Microsoft Entra ID 进行验证。

```python Initialize credential icon="shield-lock"
from azure.identity import DefaultAzureCredential

credential = DefaultAzureCredential()
```

### 创建实例 {#instantiation}

此中间件支持两种端点：

- 通过 `AZURE_CONTENT_SAFETY_ENDPOINT` 指定 Azure 内容安全资源端点。
- 通过 `AZURE_AI_PROJECT_ENDPOINT` 指定 Azure AI Foundry 项目端点。

两者均可用时，建议选择 `project_endpoint`，因为它为基于 Azure AI Foundry 的工作流提供更合适的默认值。大多数情况下，只需要设置一次环境变量，便可在创建各中间件实例时省略 `endpoint` 或 `project_endpoint`。

```python Configure endpoint icon="key"
import os

os.environ["AZURE_AI_PROJECT_ENDPOINT"] = "https://<resource>.services.ai.azure.com/api/projects/<project>"
```

从 `langchain_azure_ai.agents.middleware` 导入并配置中间件。

```python Initialize middleware icon="arrows-shuffle"
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import AzureContentModerationMiddleware

middleware = AzureContentModerationMiddleware(
    project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
    credential=DefaultAzureCredential(),
    categories=["Hate", "Violence"],
    exit_behavior="error",
)
```

## 与智能体搭配使用 {#use-with-an-agent}

按所需顺序将中间件传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。可以将 Azure AI 中间件与[内置中间件](/oss/langchain/middleware/built-in)组合使用。

```python Agent with middleware icon="robot"
from azure.identity import DefaultAzureCredential
from langchain.agents import create_agent
from langchain_azure_ai.agents.middleware import AzureContentModerationMiddleware

agent = create_agent(
    model="azure_ai:gpt-6.1-sol",
    middleware=[
        AzureContentModerationMiddleware(
            project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
            credential=DefaultAzureCredential(),
            categories=["Hate", "Violence"],
            exit_behavior="error",
        )
    ],
)
```

> [!TIP]
>
> 如果已经设置了 `AZURE_AI_PROJECT_ENDPOINT`，创建实例时通常可以省略 `project_endpoint`。


## Azure AI 内容安全 {#azure-ai-content-safety}

### 文本审核 {#text-moderation}

使用 `AzureContentModerationMiddleware` 在智能体运行前检查最后一条 `HumanMessage`，并在运行后检查最后一条 `AIMessage`。此中间件使用 Azure AI 内容安全服务检测有害内容，也可检查资源中配置的自定义阻止列表。

文本审核适用于：

- 在调用模型前拦截有害的用户输入
- 在将模型输出交给用户前进行筛查
- 在受监管或企业部署中应用自定义阻止列表
- 按不同类别和输入、输出方向执行多轮审核

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import AzureContentModerationMiddleware

middleware = AzureContentModerationMiddleware(
    project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
    credential=DefaultAzureCredential(),
    categories=["Hate", "SelfHarm", "Sexual", "Violence"],
    severity_threshold=4,
    exit_behavior="error",
    apply_to_input=True,
    apply_to_output=True,
)
```


<details>
<summary>配置选项</summary>


**`categories`**（类型：`list[str] | None`）

要分析的有害内容类别。有效值为 `'Hate'`、`'SelfHarm'`、`'Sexual'` 和 `'Violence'`。默认分析全部四个类别。


**`severity_threshold`**（类型：`int`；默认值：`4`）

触发已配置处理方式的最低严重程度分数，取值范围为 `0` 到 `6`。


**`exit_behavior`**（类型：`string`；默认值：`error`）

可设为 `'error'`、`'continue'` 或 `'replace'`。


**`apply_to_input`**（类型：`bool`；默认值：`True`）

是否在智能体运行前审核最后一条 `HumanMessage`。


**`apply_to_output`**（类型：`bool`；默认值：`True`）

是否在智能体运行后审核最后一条 `AIMessage`。


**`blocklist_names`**（类型：`list[str] | None`）

Azure 内容安全资源中配置的自定义阻止列表名称。


**`context_extractor`**（类型：`Callable | None`）

可选的可调用对象，从智能体状态及运行时中提取待审核文本。



</details>


### 图像审核 {#image-moderation}

智能体处理视觉内容时，可以使用 `AzureContentModerationForImagesMiddleware`。它从最新的输入或输出消息中提取图像，并用 Azure AI 内容安全图像分析 API 审核。

此中间件支持：

- Base64 数据 URL，例如 `data:image/png;base64,...`
- 公开的 HTTP(S) 图像 URL

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import (
    AzureContentModerationForImagesMiddleware,
)

middleware = AzureContentModerationForImagesMiddleware(
    endpoint="https://<resource>.cognitiveservices.azure.com/",
    credential=DefaultAzureCredential(),
    categories=["Hate", "SelfHarm", "Sexual", "Violence"],
    severity_threshold=4,
    exit_behavior="error",
    apply_to_input=True,
    apply_to_output=False,
)
```


<details>
<summary>配置选项</summary>


**`categories`**（类型：`list[str] | None`）

要分析的图像有害内容类别。默认分析全部四个受支持的类别。


**`severity_threshold`**（类型：`int`；默认值：`4`）

触发已配置处理方式的最低严重程度分数，取值范围为 `0` 到 `6`。


**`exit_behavior`**（类型：`string`；默认值：`error`）

可设为 `'error'` 或 `'continue'`。


**`apply_to_input`**（类型：`bool`；默认值：`True`）

是否审核最新一条 `HumanMessage` 中的图像。


**`apply_to_output`**（类型：`bool`；默认值：`False`）

是否审核最新一条 `AIMessage` 中的图像。


**`context_extractor`**（类型：`Callable | None`）

可选的可调用对象，从智能体状态及运行时中提取图像。



</details>


### 提示词防护 {#prompt-shield}

使用 `AzurePromptShieldMiddleware` 检测用户提示词及可选的辅助文档中的提示词注入。提示词注入通常发生在输入侧，因此默认只检查输入。也可以开启输出筛查。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import AzurePromptShieldMiddleware

middleware = AzurePromptShieldMiddleware(
    project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
    credential=DefaultAzureCredential(),
    exit_behavior="continue",
    apply_to_input=True,
    apply_to_output=False,
)
```


<details>
<summary>配置选项</summary>


**`exit_behavior`**（类型：`string`；默认值：`error`）

可设为 `'error'`、`'continue'` 或 `'replace'`。


**`apply_to_input`**（类型：`bool`；默认值：`True`）

是否在智能体运行前检查最新一条 `HumanMessage`。


**`apply_to_output`**（类型：`bool`；默认值：`False`）

是否在智能体运行后检查最新一条 `AIMessage`。


**`context_extractor`**（类型：`Callable | None`）

可选的可调用对象，从智能体状态和运行时中提取用户提示词及参考文档。



</details>


### 受保护材料 {#protected-material}

使用 `AzureProtectedMaterialMiddleware` 检测受保护的内容，例如有著作权的文本或代码。它可以筛查最新的用户输入和模型输出。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import AzureProtectedMaterialMiddleware

middleware = AzureProtectedMaterialMiddleware(
    endpoint="https://<resource>.cognitiveservices.azure.com/",
    credential=DefaultAzureCredential(),
    type="code",
    exit_behavior="replace",
    apply_to_input=False,
    apply_to_output=True,
    violation_message="Protected material detected. Please provide a higher-level summary instead.",
)
```


<details>
<summary>配置选项</summary>


**`type`**（类型：`string`；默认值：`text`）

要筛查的内容类型，可设为 `'text'` 或 `'code'`。


**`exit_behavior`**（类型：`string`；默认值：`error`）

可设为 `'error'`、`'continue'` 或 `'replace'`。


**`apply_to_input`**（类型：`bool`；默认值：`True`）

是否检查最新一条 `HumanMessage`。


**`apply_to_output`**（类型：`bool`；默认值：`True`）

是否检查最新一条 `AIMessage`。


**`context_extractor`**（类型：`Callable | None`）

可选的可调用对象，从智能体状态及运行时中提取待审核文本。



</details>


### 事实依据评估 {#groundedness}

使用 `AzureGroundednessMiddleware` 评估模型回答是否有智能体可访问的上下文作为依据。与本页其他中间件类不同，它在模型生成回答之后运行，对照辅助来源检查回答。

默认情况下，它从当前对话收集来源，包括系统消息内容、工具输出及附在模型回答上的相关注释。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.agents.middleware import AzureGroundednessMiddleware

middleware = AzureGroundednessMiddleware(
    project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
    credential=DefaultAzureCredential(),
    domain="Generic",
    task="QnA",
    exit_behavior="continue",
)
```


<details>
<summary>配置选项</summary>


**`domain`**（类型：`string`；默认值：`Generic`）

分析领域。支持 `'Generic'` 和 `'Medical'`。


**`task`**（类型：`string`；默认值：`Summarization`）

分析任务类型。支持 `'Summarization'` 和 `'QnA'`。


**`exit_behavior`**（类型：`string`；默认值：`error`）

可设为 `'error'` 或 `'continue'`。


**`context_extractor`**（类型：`Callable | None`）

可选的可调用对象，从智能体状态和运行时中提取回答、参考来源，以及可选的问题。



</details>


## API 参考 {#api-reference}

完整的公开 API 请参阅 [`langchain_azure_ai.agents.middleware`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-ai/langchain_azure_ai/agents/middleware) 导出的中间件，以及底层内容安全中间件包 [`langchain_azure_ai.agents.middleware.content_safety`](https://github.com/langchain-ai/langchain-azure/tree/main/libs/azure-ai/langchain_azure_ai/agents/middleware/content_safety)。
