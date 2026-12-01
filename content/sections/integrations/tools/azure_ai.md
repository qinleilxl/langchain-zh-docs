---
title: "Microsoft Foundry tools integration"
titleZh: "Microsoft Foundry 项目工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/azure_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Microsoft Foundry 模型工具。"
integration:
  name: Microsoft Foundry tools
  pypi: langchain-azure-ai
---

# Microsoft Foundry 项目工具集成



本页介绍 `langchain_azure_ai.tools` 提供的 Microsoft Foundry 项目工具。另请参阅 [Microsoft Foundry Tools（原 Azure AI Services）](/oss/integrations/tools/azure_ai_services) 所提供的工具。

如果希望智能体调用 Microsoft Foundry 项目所提供的工具能力，可以使用本页介绍的工具。

## 概览 {#overview}

| 工具 | 说明 |
|------------|-------------|
| [`AzureOpenAIModelImageGenTool`](#azureopenaimodelimagegentool) | 通过兼容 OpenAI 的 `/images/generations` 端点生成图像。 |
| [`AzureOpenAITranscriptionsTool`](#azureopenaitranscriptionstool) | 通过兼容 OpenAI 的 `/audio/transcriptions` 端点将音频文件转录为文本。 |
| [`CodeInterpreterTool`](#codeinterpretertool) | 在服务端沙箱容器中运行 Python 代码。 |
| [`WebSearchTool`](#websearchtool) | 在互联网上搜索最新信息和来源。 |
| [`FileSearchTool`](#filesearchtool) | 在向量存储中搜索相关文档内容。 |
| [`ImageGenerationTool`](#imagegenerationtool) | 使用 GPT 图像模型生成或编辑图像。 |
| [`McpTool`](#mcptool) | 访问外部模型上下文协议（MCP）服务器。 |
| [`AzureAIProjectToolbox`](#azureaiprojecttoolbox) | 从 Azure AI Foundry Toolbox 加载工具，并通过模型上下文协议（MCP）使用。 |

## 配置 {#setup}

安装依赖项，创建工具所需的资源，并提供凭据。

### 安装 {#installation}

安装集成包：

```bash pip
pip install -U "langchain-azure-ai[tools]"
```
```bash uv
uv add "langchain-azure-ai[tools]"
```

### 凭据 {#credentials}

通过 `credential` 参数传入 `DefaultAzureCredential()` 或 API 密钥字符串。`AzureAIProjectToolbox` 不支持密钥。

```python 初始化凭据 icon="shield-lock"
from azure.identity import DefaultAzureCredential

credential = DefaultAzureCredential()
```

如果使用 Microsoft Entra ID，需要在模型部署所在的资源上拥有 `Azure AI User` 角色。

### 配置端点 {#configure-endpoints}

工具支持两种端点：

- 通过 `project_endpoint`、`AZURE_AI_PROJECT_ENDPOINT` 或 `FOUNDRY_PROJECT_ENDPOINT` 指定 Azure AI Foundry 项目端点。
- 通过 `endpoint` 或 `OPENAI_BASE_URL` 指定兼容 OpenAI 的直连端点，例如 `https://<resource>.services.ai.azure.com/openai/v1`。

如果两者都可用，优先选择 `project_endpoint`。在基于 Foundry 的工作流中，它会自动解析底层服务端点。

```bash 配置端点 icon="key"
    export AZURE_AI_PROJECT_ENDPOINT="https://<resource>.services.ai.azure.com/api/projects/<project>"
```

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureOpenAIModelImageGenTool

tool = AzureOpenAIModelImageGenTool(
    endpoint="https://<resource>.services.ai.azure.com/openai/v1",
    credential=DefaultAzureCredential(),
    model="my-gpt-image-1-deployment",
)

result = tool.invoke(
    {
        "prompt": "A futuristic cityscape at sunset with flying cars",
        "n": 1,
        "size": "1024x1024",
    }
)
print(result)
```

## 工具 {#tools}

### AzureOpenAIModelImageGenTool {#azureopenaimodelimagegentool}

`langchain_azure_ai.tools` 中的 `AzureOpenAIModelImageGenTool` 通过 Microsoft Foundry Models 或 Azure OpenAI 提供的 OpenAI 兼容图像生成端点生成图像。可使用 `gpt-image-1.5`、`MAI-Image-2` 等模型。

如需在智能体流程中显式调用工具生成图像，可使用这个工具。它调用 OpenAI 客户端的 `images.generate` API，返回 Base64 编码的 PNG 数据；如果设置了 `output_directory`，则返回保存后的文件路径。

必须先部署图像生成模型，再通过 `model` 传入部署名称。


<details>
<summary>配置选项</summary>

**`project_endpoint`**（类型：`str`）

部署图像模型的 Foundry 项目。使用此参数时必须使用 Microsoft Entra ID。


**`endpoint`**（类型：`str`）

提供 `/images/generations` 路由的 OpenAI 兼容端点。


**`credential`**（类型：`str | TokenCredential`）

使用的凭据，可以是密钥或令牌凭据。


**`prompt`**（类型：`str`）

用于描述待生成图像的文本提示词。


**`n`**（类型：`int`；默认值：`1`）

要生成的图像数量。


**`size`**（类型：`str | None`；默认值：`1024x1024`）

输出图像的尺寸，例如 `1024x1024`、`1024x1792` 或 `1792x1024`，取决于模型。


**`quality`**（类型：`str | None`）

传给图像生成模型的可选质量参数，例如 `hd`，取决于模型。


**`style`**（类型：`str | None`）

可选的风格参数，例如 `vivid` 或 `natural`，取决于模型。


**`model`**（类型：`str`）

必填，指定所用图像生成模型的部署名称。使用工具前，请在 Microsoft Foundry 创建该部署。可以使用任何兼容 OpenAI 的模型，例如 MAI-Image-2。


**`output_directory`**（类型：`str | None`）

如果设置此项，生成的图像会保存为 PNG 文件，工具返回文件路径。若省略，返回 Base64 编码的 PNG 数据。


</details>


### AzureOpenAITranscriptionsTool {#azureopenaitranscriptionstool}

`langchain_azure_ai.tools` 中的 `AzureOpenAITranscriptionsTool` 通过 Microsoft Foundry Models 或 Azure OpenAI 提供的 OpenAI 兼容语音转文本端点（例如 Whisper）将音频转录为文本。

如果需要在智能体流程中将音频文件或远程音频 URL 转录成文本，可使用这个工具。它会自动处理本地文件和远程 URL，并支持多种音频格式：MP3、MP4、MPEG、MPGA、M4A、OGG、FLAC 和 WAV。

必须先部署语音转文本模型，再通过 `model` 传入部署名称。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureOpenAITranscriptionsTool

tool = AzureOpenAITranscriptionsTool(
    endpoint="https://<resource>.services.ai.azure.com/openai/v1",
    credential=DefaultAzureCredential(),
    model="my-whisper-deployment",
)

result = tool.invoke(
    {
        "audio_path": "/path/to/audio.wav",
        "language": "en",
    }
)
print(result)
```


<details>
<summary>配置选项</summary>

**`project_endpoint`**（类型：`str`）

部署语音转文本模型的 Foundry 项目。使用此参数时必须使用 Microsoft Entra ID。


**`endpoint`**（类型：`str`）

提供 `/audio/transcriptions` 路由的 OpenAI 兼容端点。


**`credential`**（类型：`str | TokenCredential`）

使用的凭据，可以是密钥或令牌凭据。


**`audio_path`**（类型：`str`）

本地音频文件的路径，或指向音频文件的 URL。


**`language`**（类型：`str | None`）

可选的 ISO-639-1 语言代码，例如 `"en"`、`"es"`、`"fr"`。未指定时，模型会自动检测语言。


**`model`**（类型：`str`）

必填，指定所用语音转文本模型的部署名称。使用工具前，请在 Microsoft Foundry 创建该部署。


</details>


### CodeInterpreterTool {#codeinterpretertool}

`CodeInterpreterTool` 让模型能够在沙箱容器中编写和运行 Python 代码，并在回复中包含结果。适合数据分析、数学计算、可视化和一般问题求解。

> [!WARNING]
>
> `langchain_azure_ai.tools.builtin` 命名空间中的工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。工具在模型的推理请求内解析，无法用于在 Azure AI Foundry 之外运行的模型。


```python
from langchain_azure_ai.tools.builtin import CodeInterpreterTool

tool = CodeInterpreterTool(
    memory_limit="4g",
)

model_with_code = model.bind_tools([tool])
response = model_with_code.invoke("Plot a sine wave using Python and explain it")
print(response)
```


<details>
<summary>配置选项</summary>

**`file_ids`**（类型：`list[str] | None`）

可选的已上传文件 ID 列表。可使对应文件在容器内可用，供代码处理。


**`memory_limit`**（类型：`str | None`）

容器的内存限制。接受 `"1g"`、`"4g"`、`"16g"` 和 `"64g"`。


**`network_policy`**（类型：`dict | None`）

容器的可选网络访问策略。


</details>


### WebSearchTool {#websearchtool}

`WebSearchTool` 可让模型在互联网上搜索与查询相关的最新信息及来源，适合提供最新资料、调研、核查事实和访问实时数据。

> [!WARNING]
>
> `langchain_azure_ai.tools.builtin` 命名空间中的工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。工具在模型的推理请求内解析，无法用于在 Azure AI Foundry 之外运行的模型。


```python
from langchain_azure_ai.tools.builtin import WebSearchTool

tool = WebSearchTool(
    search_context_size="high",
)

model_with_search = model.bind_tools([tool])
response = model_with_search.invoke(
    "What are the latest developments in quantum computing?"
)
print(response)
```


<details>
<summary>配置选项</summary>

**`search_context_size`**（类型：`'low' | 'medium' | 'high' | None`）

从整体上指定搜索结果使用多少上下文窗口空间，默认为 `"medium"`。


**`user_location`**（类型：`dict | None`）

用户的大致位置。可包含以下可选键：`city`、`country`（ISO-3166 两字母代码）、`region`、`timezone`（IANA）和 `type="approximate"`。


**`filters`**（类型：`dict | None`）

搜索筛选条件。可用可选的 `allowed_domains` 列表将结果限制在特定域名内。


</details>


### FileSearchTool {#filesearchtool}

`FileSearchTool` 从已上传的向量存储中搜索相关内容，适合从大型文档集合、知识库和已索引到向量存储中的自定义数据源检索信息。

> [!WARNING]
>
> `langchain_azure_ai.tools.builtin` 命名空间中的工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。工具在模型的推理请求内解析，无法用于在 Azure AI Foundry 之外运行的模型。


```python
from langchain_azure_ai.tools.builtin import FileSearchTool

tool = FileSearchTool(
    vector_store_ids=["vs_abc123", "vs_def456"],
    max_num_results=5,
)

model_with_search = model.bind_tools([tool])
response = model_with_search.invoke(
    "Find information about company policies on remote work"
)
print(response)
```


<details>
<summary>配置选项</summary>

**`vector_store_ids`**（类型：`list[str]`；必填）

要搜索的向量存储的 ID。必须提供至少一个 ID。


**`max_num_results`**（类型：`int | None`）

最多返回的结果数（1 至 50）。默认值为合理的数量。


**`filters`**（类型：`dict | None`）

可选的元数据筛选条件，可通过比较或复合条件缩小结果范围。


**`ranking_options`**（类型：`dict | None`）

排序选项。可用可选的 `ranker` 和 `score_threshold` 键控制结果排序。


</details>


### ImageGenerationTool {#imagegenerationtool}

`ImageGenerationTool` 可让模型借助 GPT 图像模型生成或编辑图像，适用于制作视觉素材、编辑图像和基于文字描述创作图像。该工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。如果使用其他模型，请改用 [`AzureOpenAIModelImageGenTool`](#azureopenaimodelimagegentool)。

> [!WARNING]
>
> `langchain_azure_ai.tools.builtin` 命名空间中的工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。工具在模型的推理请求内解析，无法用于在 Azure AI Foundry 之外运行的模型。


```python
from langchain_azure_ai.tools.builtin import ImageGenerationTool

tool = ImageGenerationTool(
    quality="high",
    size="1024x1024",
    model_deployment="my-gpt-image-1-deployment",
)

model_with_images = model.bind_tools([tool])
response = model_with_images.invoke(
    "Generate an image of a futuristic city with flying cars"
)
print(response)
```


<details>
<summary>配置选项</summary>

**`model_deployment`**（类型：`str | None`）

Azure AI Foundry 中图像生成模型的部署名称。设置后，工具会自动添加 HTTP 请求头 `x-ms-oai-image-generation-deployment`。


**`model`**（类型：`'gpt-image-1' | 'gpt-image-1-mini' | 'gpt-image-1.5' | None`）

要使用的图像生成模型。


**`action`**（类型：`'generate' | 'edit' | 'auto' | None`）

指定是生成新图像还是编辑现有图像，默认为 `"auto"`。


**`quality`**（类型：`'low' | 'medium' | 'high' | 'auto' | None`）

图像质量，默认为 `"auto"`。


**`size`**（类型：`'1024x1024' | '1024x1536' | '1536x1024' | 'auto' | None`）

图像尺寸，默认为 `"auto"`。


**`output_format`**（类型：`'png' | 'webp' | 'jpeg' | None`）

输出格式，默认为 `"png"`。


**`background`**（类型：`'transparent' | 'opaque' | 'auto' | None`）

生成图像时采用的背景类型。


**`input_fidelity`**（类型：`str | None`）

输出与输入图像的风格及面部特征应有多接近，可选 `"high"` 或 `"low"`。


**`input_image_mask`**（类型：`dict | None`）

用于局部重绘操作的遮罩。


**`moderation`**（类型：`'auto' | 'low' | None`）

内容审核级别，默认为 `"auto"`。


**`output_compression`**（类型：`int | None`）

压缩级别（0 至 100），默认为 100。


**`partial_images`**（类型：`int | None`）

以流式方式输出的中间图像数量（0 至 3）。


</details>


### McpTool {#mcptool}

`McpTool` 让模型能够访问外部模型上下文协议（MCP）服务器。模型可以在单个对话轮次中调用远程 MCP 服务器提供的工具，从而集成自定义服务和外部系统。

> [!WARNING]
>
> `langchain_azure_ai.tools.builtin` 命名空间中的工具必须搭配部署在 Microsoft Foundry 项目中的 OpenAI 模型使用。工具在模型的推理请求内解析，无法用于在 Azure AI Foundry 之外运行的模型。


```python
from langchain_azure_ai.tools.builtin import McpTool

tool = McpTool(
    server_label="my_mcp_server",
    server_url="https://my-mcp-server.example.com",
    allowed_tools=["tool_1", "tool_2"],
)

model_with_mcp = model.bind_tools([tool])
response = model_with_mcp.invoke(
    "Use the MCP server to retrieve user profile information"
)
print(response)
```


<details>
<summary>配置选项</summary>

**`server_label`**（类型：`str`；必填）

此 MCP 服务器的标签，用于在工具调用中识别服务器。


**`server_url`**（类型：`str | None`）

MCP 服务器的 URL。必须提供 `server_url` 或 `connector_id` 中的至少一个。


**`connector_id`**（类型：`str | None`）

内置服务连接器的标识符，例如 `"connector_gmail"`。必须提供 `server_url` 或 `connector_id` 中的至少一个。


**`allowed_tools`**（类型：`list[str] | dict | None`）

允许模型在该服务器上调用的工具名称列表，或用于筛选工具的字典。


**`headers`**（类型：`dict[str, str] | None`）

发送到 MCP 服务器的每个请求可附加的 HTTP 请求头，例如用于身份验证。


**`require_approval`**（类型：`'always' | 'never' | dict | None`）

是否必须在工具调用执行前由人工批准。


**`server_description`**（类型：`str | None`）

提供给模型的可选 MCP 服务器描述。


**`authorization`**（类型：`str | None`）

用于访问 MCP 服务器的 OAuth 访问令牌。


</details>


## 工具箱 {#toolboxes}

<span id="setup-1"></span>

### 配置 {#setup-2}

安装所需依赖项：

```bash pip
pip install -U "langchain-azure-ai[tools]" langchain-mcp-adapters httpx
```
```bash uv
uv add "langchain-azure-ai[tools]" langchain-mcp-adapters httpx
```

### AzureAIProjectToolbox {#azureaiprojecttoolbox}

`langchain_azure_ai.tools` 中的 `AzureAIProjectToolbox` 从 Azure AI Foundry Toolbox 加载工具，然后通过模型上下文协议（MCP）提供这些工具。

Azure AI Foundry Toolbox 是托管的多 MCP 服务器，可在单一 MCP 端点下汇集多个已配置的工具。如果希望在智能体中动态加载并使用 Azure AI Foundry 项目中的一组工具，可使用这个工具箱。

工具箱会自动处理：

- 通过 Azure Identity 执行 Bearer 令牌身份验证。
- 妥善处理 OAuth 同意错误：返回带有同意 URL 的后备工具，而不是抛出异常。
- 对会发出不完整 JSON Schema 的 MCP 服务器自动清理工具架构。

在 Microsoft Foundry 项目中创建工具箱。配置说明见 [Foundry 中的 Toolbox 文档](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/toolbox)。


<details>
<summary>配置参数</summary>

**`project_endpoint`**（类型：`str`）

Azure AI Foundry 项目端点，例如 `https://<resource>.services.ai.azure.com/api/projects/<project>`。未提供时回退到环境变量 `AZURE_AI_PROJECT_ENDPOINT` 或 `FOUNDRY_PROJECT_ENDPOINT`。


**`toolbox_name`**（类型：`str`）

Azure AI Foundry 中配置的工具箱名称。此参数必填。


**`api_version`**（类型：`str`；默认值：`v1`）

附加到 MCP URL 末尾的工具箱 API 版本。


**`credential`**（类型：`str | TokenCredential`）

用于 Bearer 令牌身份验证的 Azure 凭据。接受字符串（静态 Bearer 令牌）或任意 `TokenCredential`，例如 `DefaultAzureCredential`。默认为 `DefaultAzureCredential()`。


**`extra_headers`**（类型：`dict[str, str]`）

MCP 请求中要包含的其他 HTTP 请求头。如未设置 `Foundry-Features` 请求头，会自动以默认值添加。


</details>


#### 基本用法 {#basic-usage}

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIProjectToolbox
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain.messages import HumanMessage

async def main():
    toolbox = AzureAIProjectToolbox(
        project_endpoint="https://<resource>.services.ai.azure.com/api/projects/<project>",
        toolbox_name="my-toolbox",
    )
    tools = await toolbox.get_tools()

    model = init_chat_model("azure_ai:gpt-5-mini", credential=DefaultAzureCredential())
    agent = create_agent(
        model=model,
        tools=tools,
    )

    result = await agent.ainvoke({
        "messages": [HumanMessage("What can you do with the available tools?")]
    })
    return result
```

也可以改用环境变量：

```bash
export AZURE_AI_PROJECT_ENDPOINT="https://<resource>.services.ai.azure.com/api/projects/<project>"
```

然后不传参数实例化，或只传入 `toolbox_name`：

```python
from langchain_azure_ai.tools import AzureAIProjectToolbox

toolbox = AzureAIProjectToolbox(toolbox_name="my-toolbox")
tools = await toolbox.get_tools()
```

#### 使用异步上下文管理器 {#using-async-context-manager}

支持用更方便的 `async with` 语法：

```python
async with AzureAIProjectToolbox(toolbox_name="my-toolbox") as toolbox:
    tools = await toolbox.get_tools()
```

#### 接入智能体 {#integration-with-agents}

`get_tools()` 方法返回 `BaseTool` 实例的列表，可直接用于任意 LangChain 智能体模式：

```python 使用 AzureAIProjectToolbox 的智能体 icon="robot"
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIProjectToolbox
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

async def main():
    credential = DefaultAzureCredential()
    toolbox = AzureAIProjectToolbox(
        toolbox_name="my-toolbox",
        credential=credential,
    )

    tools = await toolbox.get_tools()

    model = init_chat_model("azure_ai:gpt-5-mini", credential=credential)
    agent = create_agent(
        model=model,
        tools=tools,
        system_prompt=(
            "You are a helpful assistant with access to a set of tools from "
            "Azure AI Foundry. Use them to help the user with their requests."
        ),
    )

    return agent
```

## API 参考 {#api-reference}

```python
from langchain_azure_ai.tools import (
    AzureAIProjectToolbox,
    AzureOpenAIModelImageGenTool,
    AzureOpenAITranscriptionsTool,
)
from langchain_azure_ai.tools.builtin import (
    CodeInterpreterTool,
    FileSearchTool,
    ImageGenerationTool,
    McpTool,
    WebSearchTool,
)
```
