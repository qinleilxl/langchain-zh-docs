---
title: "Microsoft Foundry Tools (formerly Azure AI Services) tools integration"
titleZh: "Microsoft Foundry Tools（原 Azure AI Services）集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/azure_ai_services"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Microsoft Foundry Tools（原 Azure AI Services）。"
integration:
  name: Microsoft Foundry Tools (formerly Azure AI Services) tools
  pypi: langchain-azure-ai
---

# Microsoft Foundry Tools（原 Azure AI Services）集成


Microsoft Foundry Tools（原 Azure AI Services）将 Azure AI 服务 API 封装成智能体工具。这些工具包含在 `langchain-azure-ai` 软件包中，由 `langchain_azure_ai.tools` 导出。可以单独实例化，也可以用 `AzureAIServicesToolkit` 一并加载。

如果希望 LangChain 智能体使用 Azure 托管服务分析文档、图像或医疗文本，可以使用这些工具。

## 概览 {#overview}

| 工具 | 说明 |
|------------|-------------|
| [`AzureAIContentUnderstandingTool`](#azureaicontentunderstandingtool) | 从文档、图像、音频和视频提取结构化内容。 |
| [`AzureAIDocumentIntelligenceTool`](#azureaidocumentintelligencetool) | 解析文档，得到 OCR 文本、表格和键值对。 |
| [`AzureAIImageAnalysisTool`](#azureaiimageanalysistool) | 执行 OCR、生成图像描述、添加标签、检测物体等图像分析。 |
| [`AzureAISpeechToTextTool`](#azureaispeechtotexttool) | 将音频文件转录为文本，支持多种语言。 |
| [`AzureAITextToSpeechTool`](#azureaitexttospeechtool) | 将文本转换为合成语音，支持多种语言。 |
| [`AzureAITextAnalyticsHealthTool`](#azureaitextanalyticshealthtool) | 从医疗文本中提取医学实体。 |

### 功能 {#features}

- 所有服务工具共用一套身份验证和端点处理机制。
- 支持 Azure AI Foundry 项目端点和直连服务端点。
- 为多模态内容提取、文档解析、图像分析、语音转文本、文本转语音和医疗文本分析提供独立工具。
- 使用 `AzureAIServicesToolkit` 一次加载全部服务工具。
- 转录时自动检测音频来源，即本地文件或远程 URL。
- 使用 BCP-47 语言代码的多语言语音识别和合成。
- 将合成语音输出为 WAV 文件。

## 配置 {#setup}

安装集成包，配置 Azure AI Foundry 项目端点或直连 Azure AI Services 端点，并提供凭据。

### 安装 {#installation}

安装软件包时指定 `tools` 可选依赖：

```bash pip
pip install -U "langchain-azure-ai[tools]"
```
```bash uv
uv add "langchain-azure-ai[tools]"
```

此选项会安装工具所需的服务专用依赖，包括 `azure-ai-documentintelligence`、`azure-ai-vision-imageanalysis`、`azure-cognitiveservices-speech` 和 `azure-ai-textanalytics`。基础软件包已包含 `azure-ai-contentunderstanding`。

### 凭据 {#credentials}

通过 `credential` 参数传入 `DefaultAzureCredential()` 或 API 密钥字符串。如果使用 Foundry 项目端点，请使用 Microsoft Entra ID 凭据，例如 `DefaultAzureCredential()`。

```python 初始化凭据 icon="shield-lock"
from azure.identity import DefaultAzureCredential

credential = DefaultAzureCredential()
```

### 配置端点 {#configure-endpoints}

服务工具支持两种端点：

- 通过 `project_endpoint` 或 `AZURE_AI_PROJECT_ENDPOINT` 指定 Azure AI Foundry 项目端点。
- 通过 `endpoint` 或 `AZURE_AI_INFERENCE_ENDPOINT` 指定直连 Azure AI Services 端点。

如果两者都可用，优先选择 `project_endpoint`，因为它会在基于 Foundry 的工作流中自动解析底层服务端点。

```bash 配置端点 icon="key"
export AZURE_AI_PROJECT_ENDPOINT="https://<resource>.services.ai.azure.com/api/projects/<project>"
```

### 实例化工具 {#instantiate-a-tool}

如果已设置 `AZURE_AI_PROJECT_ENDPOINT`，一般可以在实例化时省略 `project_endpoint`。

```python 初始化工具 icon="arrows-shuffle"
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIContentUnderstandingTool

tool = AzureAIContentUnderstandingTool(
    credential=DefaultAzureCredential(),
)

result = tool.invoke(
    {"source": "https://example.com/invoice.pdf", "source_type": "url"}
)
print(result)
```

## 与智能体搭配使用 {#use-with-an-agent}

将一个或多个工具传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。

```python 使用工具的智能体 icon="robot"
from azure.identity import DefaultAzureCredential
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_azure_ai.tools import (
    AzureAIDocumentIntelligenceTool,
    AzureAIImageAnalysisTool,
)

credential = DefaultAzureCredential()
tools = [
    AzureAIDocumentIntelligenceTool(credential=credential),
    AzureAIImageAnalysisTool(credential=credential),
]

agent = create_agent(
    model=init_chat_model("azure_ai:gpt-4.1", credential=credential),
    tools=tools,
    system_prompt=(
        "You are a document and image analysis assistant. Use tools when the "
        "user asks you to inspect files or images."
    ),
)
```

## 使用工具包 {#use-the-toolkit}

使用 `AzureAIServicesToolkit` 获取全部服务工具，并让它们共用凭据与端点配置。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIServicesToolkit

toolkit = AzureAIServicesToolkit(credential=DefaultAzureCredential())
tools = toolkit.get_tools()
```

## 工具 {#tools}

### AzureAIContentUnderstandingTool {#azureaicontentunderstandingtool}

`AzureAIContentUnderstandingTool` 从文档、图像、音频和视频中提取结构化内容。它返回类似 Markdown 的提取内容，也可以返回所选分析器提供的结构化字段。

工具默认使用 `analyzer_id="prebuilt-documentSearch"`。可以为其他模态换用不同的分析器，例如 `prebuilt-audioSearch` 或 `prebuilt-videoSearch`。如果分析器依赖自定义模型部署名称，可以传入 `model_deployments`。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIContentUnderstandingTool

tool = AzureAIContentUnderstandingTool(
    credential=DefaultAzureCredential(),
    analyzer_id="prebuilt-documentSearch",
)

result = tool.invoke(
    {"source": "https://example.com/contract.pdf", "source_type": "url"}
)
print(result)
```


<details>
<summary>配置选项</summary>

**`source`**（类型：`str`）

要分析的输入。传入公开 URL、本地文件路径或 Base64 编码的数据。


**`source_type`**（类型：`Literal['url', 'path', 'base64']`；默认值：`url`）

控制工具如何解释 `source`。


**`analyzer_id`**（类型：`str`；默认值：`prebuilt-documentSearch`）

要运行的 Content Understanding 分析器。


**`model_deployments`**（类型：`dict[str, str] | None`）

如果自定义分析器需要模型部署名称，可以通过此项提供从模型名称到部署名称的映射。


</details>


### AzureAIDocumentIntelligenceTool {#azureaidocumentintelligencetool}

`AzureAIDocumentIntelligenceTool` 从文档中提取 OCR 文本、表格和键值对。它适用于发票、表单、收据、合同等涉及大量文档的流程，尤其是智能体需要结构化输出而非只有原始文本时。

工具默认使用 `model_id="prebuilt-layout"`。公开输入架构接受 `url`、`path` 和 `base64` 来源。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAIDocumentIntelligenceTool

tool = AzureAIDocumentIntelligenceTool(
    credential=DefaultAzureCredential(),
    model_id="prebuilt-layout",
)

result = tool.invoke(
    {"source": "https://example.com/invoice.pdf", "source_type": "url"}
)
print(result)
```


<details>
<summary>配置选项</summary>

**`source`**（类型：`str`）

输入文档。传入公开 URL、本地文件路径或 Base64 编码的数据。


**`source_type`**（类型：`Literal['url', 'path', 'base64']`；默认值：`url`）

控制工具如何解释 `source`。


**`model_id`**（类型：`str`；默认值：`prebuilt-layout`）

要运行的 Document Intelligence 模型。


</details>


### AzureAIImageAnalysisTool {#azureaiimageanalysistool}

`AzureAIImageAnalysisTool` 分析图像并返回 JSON 格式的摘要。启用相应功能后，摘要可包含图像描述、OCR 文本、标签、物体、人物和智能裁剪结果。

默认情况下，工具启用多种视觉功能，包括 `TAGS`、`OBJECTS`、`CAPTION`、`DENSE_CAPTIONS`、`READ`、`SMART_CROPS` 和 `PEOPLE`。

```python
from azure.identity import DefaultAzureCredential
from azure.ai.vision.imageanalysis.models import VisualFeatures
from langchain_azure_ai.tools import AzureAIImageAnalysisTool

tool = AzureAIImageAnalysisTool(
    credential=DefaultAzureCredential(),
    visual_features=[
        VisualFeatures.CAPTION,
        VisualFeatures.READ,
        VisualFeatures.TAGS,
    ],
)

result = tool.invoke(
    {"source": "https://example.com/whiteboard.png", "source_type": "url"}
)
print(result)
```


<details>
<summary>配置选项</summary>

**`source`**（类型：`str`）

输入图像。传入公开 URL、本地文件路径或 Base64 编码的数据。


**`source_type`**（类型：`Literal['url', 'path', 'base64']`）

控制工具如何解释 `source`。


**`visual_features`**（类型：`list[VisualFeatures] | None`）

可选的图像分析功能列表。省略时使用工具的默认功能集。


</details>


### AzureAITextAnalyticsHealthTool {#azureaitextanalyticshealthtool}

`AzureAITextAnalyticsHealthTool` 从医疗文本中提取医疗实体。适用于临床记录、患者摘要、接诊表单和研究流程，尤其是智能体需要的是医疗实体而不是自由文本摘要时。

工具接受纯文本 `query`，可用可选参数 `language` 和 `country_hint` 配置默认值。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAITextAnalyticsHealthTool

tool = AzureAITextAnalyticsHealthTool(
    credential=DefaultAzureCredential(),
    language="en",
    country_hint="us",
)

result = tool.invoke(
    "The patient reports chest pain and was prescribed aspirin after the visit."
)
print(result)
```


<details>
<summary>配置选项</summary>

**`query`**（类型：`str`）

要分析的医疗文本。


**`language`**（类型：`str | None`）

可选的输入文本默认语言。


**`country_hint`**（类型：`str | None`）

可选的国家或地区提示，由底层 Text Analytics 客户端使用。


</details>


### AzureAISpeechToTextTool {#azureaispeechtotexttool}

`AzureAISpeechToTextTool` 通过 Azure AI Speech 服务将音频文件转录为文本。它支持多种音频格式，并可处理本地文件和远程音频 URL。

工具会自动检测输入是本地文件路径还是远程 URL，并按需下载远程文件。适用于智能体需要将语音音频转换成文字的流程。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAISpeechToTextTool

tool = AzureAISpeechToTextTool(
    credential=DefaultAzureCredential(),
    endpoint="https://eastus.api.cognitive.microsoft.com/",
    speech_language="en-US",
)

result = tool.invoke("path/to/audio.wav")
print(result)
```


<details>
<summary>配置选项</summary>

**`query`**（类型：`str`）

本地音频文件的路径，或指向音频文件的 URL。支持 WAV、MP3、OGG、FLAC 等常用音频格式。


**`speech_language`**（类型：`str`；默认值：`en-US`）

语音语言的 BCP-47 代码，例如 `"en-US"`、`"es-ES"`、`"fr-FR"`。默认为 `"en-US"`。


**`endpoint`**（类型：`str`）

Azure AI Speech 服务端点，例如 `https://eastus.api.cognitive.microsoft.com/`。可通过环境变量 `AZURE_AI_INFERENCE_ENDPOINT` 设置，也可从 `AZURE_AI_PROJECT_ENDPOINT` 解析。


**`credential`**（类型：`str | TokenCredential`）

使用的凭据，可以是订阅密钥字符串或任意 `TokenCredential`，例如 `DefaultAzureCredential`。


</details>


### AzureAITextToSpeechTool {#azureaitexttospeechtool}

`AzureAITextToSpeechTool` 使用 Azure AI Speech 服务将文本转换成语音音频。它合成所提供的文本，并返回包含合成语音的本地 WAV 文件路径。

工具通过 BCP-47 语言代码支持多语言语音合成，适用于智能体需要从文本生成音频解说、配音或语音通知的流程。

```python
from azure.identity import DefaultAzureCredential
from langchain_azure_ai.tools import AzureAITextToSpeechTool

tool = AzureAITextToSpeechTool(
    credential=DefaultAzureCredential(),
    endpoint="https://eastus.api.cognitive.microsoft.com/",
    speech_language="en-US",
)

result = tool.invoke("Hello, this is a test of text to speech synthesis.")
print(result)  # Returns path to generated WAV file
```


<details>
<summary>配置选项</summary>

**`query`**（类型：`str`）

要转换成语音的文本。


**`speech_language`**（类型：`str`；默认值：`en-US`）

语音语言的 BCP-47 代码，例如 `"en-US"`、`"es-ES"`、`"fr-FR"`。默认为 `"en-US"`。


**`endpoint`**（类型：`str`）

Azure AI Speech 服务端点，例如 `https://eastus.api.cognitive.microsoft.com/`。可通过环境变量 `AZURE_AI_INFERENCE_ENDPOINT` 设置，也可从 `AZURE_AI_PROJECT_ENDPOINT` 解析。


**`credential`**（类型：`str | TokenCredential`）

使用的凭据，可以是订阅密钥字符串或任意 `TokenCredential`，例如 `DefaultAzureCredential`。


</details>


## API 参考 {#api-reference}

```python
from langchain_azure_ai.tools import (
    AzureAIServicesToolkit,
    AzureAIContentUnderstandingTool,
    AzureAIDocumentIntelligenceTool,
    AzureAIImageAnalysisTool,
    AzureAISpeechToTextTool,
    AzureAITextToSpeechTool,
    AzureAITextAnalyticsHealthTool,
)
```
