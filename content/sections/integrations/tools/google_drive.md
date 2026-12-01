---
title: "Google drive integration"
titleZh: "Google Drive 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/google_drive"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Drive 工具。"
integration:
  name: Google drive
  pypi: langchain-googledrive
---

# Google Drive 工具集成


本笔记本演示如何通过 LangChain 连接 `Google Drive API`。

## 前置条件 {#prerequisites}

1. 创建 Google Cloud 项目，或使用现有项目。
1. 启用 [Google Drive API](https://console.cloud.google.com/flows/enableapi?apiid=drive.googleapis.com)。
1. [为桌面应用授权凭据](https://developers.google.com/drive/api/quickstart/python#authorize_credentials_for_a_desktop_application)。
1. 运行 `pip install -U google-api-python-client google-auth-httplib2 google-auth-oauthlib`。

## 获取 Google 文档数据 {#instructions-for-retrieving-your-google-docs-data}

`GoogleDriveTools` 和 `GoogleDriveWrapper` 默认从 `~/.credentials/credentials.json` 读取 `credentials.json` 文件。可以将 `GOOGLE_ACCOUNT_FILE` 环境变量设为自定义路径，例如 `custom/path/to/credentials.json`。
`token.json` 默认位于同一目录，也可用 `token_path` 参数指定位置。第一次使用工具时会自动创建 `token.json`。

`GoogleDriveSearchTool` 可以按查询条件检索一组文件。

默认情况下，若指定了 `folder_id`，该文件夹下名称匹配查询的所有文件都可以检索并转换为 `Document`。

```python
pip install -qU  google-api-python-client google-auth-httplib2 google-auth-oauthlib
```

可以从 URL 中获取文件夹和文档 ID：

* 文件夹：[drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5](https://drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5)，对应的文件夹 ID 为 `"1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5"`。
* 文档：[docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit](https://docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit)，对应的文档 ID 为 `"1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw"`。

特殊值 `root` 代表你的个人根目录。

```python
folder_id = "root"
# folder_id='1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5'
```

默认情况下，以下 MIME 类型的文件均可转换为 `Document`。
* text/text
* text/plain
* text/html
* text/csv
* text/markdown
* image/png
* image/jpeg
* application/epub+zip
* application/pdf
* application/rtf
* application/vnd.google-apps.document（Google 文档）
* application/vnd.google-apps.presentation（Google 幻灯片）
* application/vnd.google-apps.spreadsheet（Google 表格）
* application/vnd.google.colaboratory（Colab 笔记本）
* application/vnd.openxmlformats-officedocument.presentationml.presentation（PPTX）
* application/vnd.openxmlformats-officedocument.wordprocessingml.document（DOCX）

可以更新或自定义此设置。请参阅 `GoogleDriveAPIWrapper` 的文档。

必须安装相应的软件包。

```python
pip install -qU  unstructured langchain-googledrive
```

```python
import os

from langchain_googledrive.tools.google_drive.tool import GoogleDriveSearchTool
from langchain_googledrive.utilities.google_drive import GoogleDriveAPIWrapper

os.environ["GOOGLE_ACCOUNT_FILE"] = "custom/path/to/credentials.json"

# By default, search only in the filename.
tool = GoogleDriveSearchTool(
    api_wrapper=GoogleDriveAPIWrapper(
        folder_id=folder_id,
        num_results=2,
        template="gdrive-query-in-folder",  # Search in the body of documents
    )
)
```

```python
import logging

logging.basicConfig(level=logging.INFO)
```

```python
tool.run("machine learning")
```

```python
tool.description
```

```text
"A wrapper around Google Drive Search. Useful for when you need to find a document in google drive. The input should be formatted as a list of entities separated with a space. As an example, a list of keywords is 'hello word'."
```

## 在 ReAct 智能体中使用工具 {#use-the-tool-within-a-react-agent}

要创建使用 Google Jobs 工具的智能体，请先安装 LangGraph。

```python
pip install -qU langgraph langchain-openai
```

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 初始化 ReAct 智能体。要访问 OpenAI 聊天模型，还需要在 [platform.openai.com](https://platform.openai.com) 获取并设置 OPEN_API_KEY。

```python
import os

from langchain.chat_models import init_chat_model
from langchain.agents import create_agent


os.environ["OPENAI_API_KEY"] = "your-openai-api-key"


model = init_chat_model("gpt-5.4-mini", model_provider="openai", temperature=0)
agent = create_agent(model, tools=[tool])

stream = agent.stream_events(
    {"messages": [("user", "Search in google drive, who is 'Yann LeCun' ?")]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```
