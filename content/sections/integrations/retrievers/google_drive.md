---
title: "Google drive integration"
titleZh: "Google Drive 检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/google_drive"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Google Drive 检索器。"
integration:
  name: Google drive
  pypi: langchain-google-community
---

# Google Drive 检索器集成

本笔记本介绍如何从 `Google Drive` 检索文档。

## 前提条件 {#prerequisites}

1. 创建 Google Cloud 项目，或使用现有项目。
1. 启用 [Google Drive API](https://console.cloud.google.com/flows/enableapi?apiid=drive.googleapis.com)。
1. [为桌面应用授权凭据](https://developers.google.com/drive/api/quickstart/python#authorize_credentials_for_a_desktop_application)。
1. `pip install -U google-api-python-client google-auth-httplib2 google-auth-oauthlib`

## 检索 Google 文档 {#retrieve-the-google-docs}

默认情况下，`GoogleDriveRetriever` 会在 `~/.credentials/credentials.json` 查找 `credentials.json`。可以通过 `GOOGLE_ACCOUNT_FILE` 环境变量更改路径。
`token.json` 默认位于同一目录，也可以用 `token_path` 参数指定位置。首次使用检索器时，系统会自动创建 `token.json`。

`GoogleDriveRetriever` 支持通过查询检索一组符合条件的文件。

默认情况下，使用 `folder_id` 时，可以检索该文件夹中的所有文件并转换为 `Document`。

可以从 URL 获取文件夹 ID 和文档 ID：

* 文件夹：[drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5](https://drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5)，文件夹 ID 为 `"1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5"`。
* 文档：[docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit](https://docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit)，文档 ID 为 `"1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw"`。

特殊值 `root` 指向个人云端硬盘的根目录。

```python
from langchain_googledrive.retrievers import GoogleDriveRetriever

folder_id = "root"
# folder_id='1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5'

retriever = GoogleDriveRetriever(
    num_results=2,
)
```

默认情况下，具有下列 MIME 类型的文件都可以转换为 `Document`：

* `text/text`
* `text/plain`
* `text/html`
* `text/csv`
* `text/markdown`
* `image/png`
* `image/jpeg`
* `application/epub+zip`
* `application/pdf`
* `application/rtf`
* `application/vnd.google-apps.document`（Google 文档，GDoc）
* `application/vnd.google-apps.presentation`（Google 幻灯片，GSlide）
* `application/vnd.google-apps.spreadsheet`（Google 表格，GSheet）
* `application/vnd.google.colaboratory`（Colab 笔记本）
* `application/vnd.openxmlformats-officedocument.presentationml.presentation`（PPTX）
* `application/vnd.openxmlformats-officedocument.wordprocessingml.document`（DOCX）

可以更新或自定义上述行为。详情见 `GoogleDriveRetriever` 文档。

请确保已安装对应的软件包。

```python
pip install -qU  unstructured
```

```python
retriever.invoke("machine learning")
```

可以自定义文件筛选条件。检索器提供以下预定义筛选模板：

| 模板 | 说明 |
| --------------------------------------   | --------------------------------------------------------------------- |
| `gdrive-all-in-folder` | 返回 `folder_id` 下的所有兼容文件 |
| `gdrive-query` | 在所有云端硬盘中搜索 `query` |
| `gdrive-by-name` | 搜索文件名为 `query` 的文件 |
| `gdrive-query-in-folder` | 在 `folder_id` 下搜索 `query`（设置 `_recursive=true` 时也搜索子文件夹） |
| `gdrive-mime-type` | 搜索指定 `mime_type` 的文件 |
| `gdrive-mime-type-in-folder` | 在 `folder_id` 下搜索指定 `mime_type` 的文件 |
| `gdrive-query-with-mime-type` | 在指定 `mime_type` 的文件中搜索 `query` |
| `gdrive-query-with-mime-type-and-folder` | 在 `folder_id` 下指定 `mime_type` 的文件中搜索 `query` |

```python
retriever = GoogleDriveRetriever(
    template="gdrive-query",  # Search everywhere
    num_results=2,  # But take only 2 documents
)
for doc in retriever.invoke("machine learning"):
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

也可以用专门的 `PromptTemplate` 自定义提示词。

```python
from langchain_core.prompts import PromptTemplate

retriever = GoogleDriveRetriever(
    template=PromptTemplate(
        input_variables=["query"],
        # See https://developers.google.com/drive/api/guides/search-files
        template="(fullText contains '{query}') "
        "and mimeType='application/vnd.google-apps.document' "
        "and modifiedTime > '2000-01-01T00:00:00' "
        "and trashed=false",
    ),
    num_results=2,
    # See https://developers.google.com/drive/api/v3/reference/files/list
    includeItemsFromAllDrives=False,
    supportsAllDrives=False,
)
for doc in retriever.invoke("machine learning"):
    print(f"{doc.metadata['name']}:")
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

## 使用 Google Drive 的 description 元数据 {#use-google-drive-description-metadata}

Google Drive 文件的元数据中有一个 `description` 字段（见*文件的详细信息*）。
使用 `snippets` 模式可以返回选定文件的描述。

```python
retriever = GoogleDriveRetriever(
    template="gdrive-mime-type-in-folder",
    folder_id=folder_id,
    mime_type="application/vnd.google-apps.document",  # Only Google Docs
    num_results=2,
    mode="snippets",
    includeItemsFromAllDrives=False,
    supportsAllDrives=False,
)
retriever.invoke("machine learning")
```
