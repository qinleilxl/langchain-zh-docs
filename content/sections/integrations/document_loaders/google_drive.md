---
title: "Google drive integration"
titleZh: "Google Drive 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_drive"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Drive 文档加载器。"
integration:
  name: Google drive
  pypi: langchain-google-community
---

# Google Drive 文档加载器集成





> [Google Drive](https://en.wikipedia.org/wiki/Google_Drive) 是 Google 开发的文件存储和同步服务。

本笔记本介绍如何从 `Google Drive` 加载文档。目前仅支持 `Google Docs`。

## 前提条件 {#prerequisites}

1. 创建一个 Google Cloud 项目，或使用现有项目。
1. 启用 [Google Drive API](https://console.cloud.google.com/flows/enableapi?apiid=drive.googleapis.com)。
1. [为桌面应用配置授权凭据](https://developers.google.com/drive/api/quickstart/python#authorize_credentials_for_a_desktop_application)。
1. `pip install -U google-api-python-client google-auth-httplib2 google-auth-oauthlib`

## 摄入 Google 文档数据的步骤 {#-instructions-for-ingesting-your-google-docs-data}

将环境变量 `GOOGLE_APPLICATION_CREDENTIALS` 设置为空字符串（`""`）。

默认情况下，`GoogleDriveLoader` 在 `~/.credentials/credentials.json` 查找 `credentials.json`，可用关键字参数 `credentials_path` 更改位置。`token.json` 同理，默认位置为 `~/.credentials/token.json`，可通过构造参数 `token_path` 更改。

初次使用 GoogleDriveLoader 时，浏览器会显示授权页面，用于验证用户身份。完成验证后，会自动在指定路径或默认路径创建 `token.json`。如果该路径已有 `token.json`，则不会再次提示验证。

`GoogleDriveLoader` 可以根据 Google 文档的 ID 列表或文件夹 ID 加载。可从 URL 中找到文件夹和文档 ID：

* 文件夹：[drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5](https://drive.google.com/drive/u/0/folders/1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5)，文件夹 ID 为 `"1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5"`。
* 文档：[docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit](https://docs.google.com/document/d/1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw/edit)，文档 ID 为 `"1bfaMQ18_i56204VaQDVeAFpqEijJTgvurupdEDiaUQw"`。

```python
pip install -qU langchain-google-community[drive]
```

```python
from langchain_google_community import GoogleDriveLoader
```

```python
loader = GoogleDriveLoader(
    folder_id="1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5",
    token_path="/path/where/you/want/token/to/be/created/google_token.json",
    # Optional: configure whether to recursively fetch files from subfolders. Defaults to False.
    recursive=False,
)
```

```python
docs = loader.load()
```

传入 `folder_id` 时，默认加载所有文档、表格和 PDF 文件。可传入 `file_types` 参数调整加载范围。

```python
loader = GoogleDriveLoader(
    folder_id="1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5",
    file_types=["document", "sheet"],
    recursive=False,
)
```

## 传入可选的文件加载器 {#passing-in-optional-file-loaders}

处理 Google 文档和 Google 表格之外的文件时，可以将可选的文件加载器传给 `GoogleDriveLoader`。此加载器会处理 MIME 类型不属于 Google 文档或 Google 表格的文件。下例演示如何用一个文件加载器加载 Google Drive 中的 Excel 文件。

> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import UnstructuredFileIOLoader
from langchain_google_community import GoogleDriveLoader
```

```python
file_id = "1x9WBtFPWMEAdjcJzPScRsjpjQvpSo_kz"
loader = GoogleDriveLoader(
    file_ids=[file_id],
    file_loader_cls=UnstructuredFileIOLoader,
    file_loader_kwargs={"mode": "elements"},
)
```

```python
docs = loader.load()
```

```python
docs[0]
```

也可以用以下方式处理既有普通文件、又有 Google 文档或表格的文件夹：

```python
folder_id = "1asMOHY1BqBS84JcRbOag5LOJac74gpmD"
loader = GoogleDriveLoader(
    folder_id=folder_id,
    file_loader_cls=UnstructuredFileIOLoader,
    file_loader_kwargs={"mode": "elements"},
)
```

```python
docs = loader.load()
```

```python
docs[0]
```

```python
```

## 扩展用法 {#extended-usage}

外部（非官方）组件 `langchain-googledrive` 可以处理 Google Drive 的复杂用法。
它与 `langchain_community.document_loaders.GoogleDriveLoader` 兼容，
可以替代后者。

为了兼容容器环境，身份验证通过环境变量 `̀GOOGLE_ACCOUNT_FILE` 指定用户或服务账号的凭据文件。

```python
pip install -qU  langchain-googledrive
```

```python
folder_id = "root"
# folder_id='1yucgL9WGgWZdM1TOuKkeghlPizuzMYb5'
```

```python
# Use the advanced version.
from langchain_googledrive.document_loaders import GoogleDriveLoader
```

```python
loader = GoogleDriveLoader(
    folder_id=folder_id,
    recursive=False,
    num_results=2,  # Maximum number of file to load
)
```

默认情况下，以下 MIME 类型的文件都可转换为 `Document`：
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
* application/vnd.openxmlformats-officedocument.presentationml.presentation (PPTX)
* application/vnd.openxmlformats-officedocument.wordprocessingml.document (DOCX)

可以更新或自定义这份列表，具体见 `GDriveLoader` 文档。

必须安装相应的软件包。

```python
pip install -qU  unstructured
```

```python
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

### 加载获授权的身份 {#loading-auth-identities}

对 Google Drive 加载器摄入的每个文件，可以在对应 Document 的元数据中一并加载获授权的身份。

```python
from langchain_google_community import GoogleDriveLoader

loader = GoogleDriveLoader(
    folder_id=folder_id,
    load_auth=True,
    # Optional: configure whether to load authorized identities for each Document.
)

doc = loader.load()
```

传入 load_auth=True 可将 Google Drive 文档的访问身份加入元数据。

```python
doc[0].metadata
```

### 加载扩展元数据 {#loading-extended-metadata}

每个 Document 的元数据还可以获取以下附加字段：

* full_path：文件在 Google Drive 中的完整路径。
* owner：文件所有者。
* size：文件大小。

```python
from langchain_google_community import GoogleDriveLoader

loader = GoogleDriveLoader(
    folder_id=folder_id,
    load_extended_matadata=True,
    # Optional: configure whether to load extended metadata for each Document.
)

doc = loader.load()
```

传入 load_extended_matadata=True 可将 Google Drive 文档的扩展信息加入元数据。

```python
doc[0].metadata
```

### 自定义搜索模式 {#customize-the-search-pattern}

可以设置 Google [`list()`](https://developers.google.com/drive/api/v3/reference/files/list)
API 支持的所有参数。

可通过 `PromptTemplate()` 定义 Google 请求的新模式。
提示模板的变量可通过构造函数的 `kwargs` 设置。
以下提供若干预设请求（使用 `{query}`、`{folder_id}` 和/或 `{mime_type}`）：

可自定义文件筛选条件，也可以使用以下预设筛选器：

| 模板 | 说明 |
| -------------------------------------- | --------------------------------------------------------------------- |
| gdrive-all-in-folder | 返回 `folder_id` 中所有兼容的文件。 |
| gdrive-query | 在所有云端硬盘中搜索 `query`。 |
| gdrive-by-name | 按文件名 `query` 搜索。 |
| gdrive-query-in-folder | 在 `folder_id` 中搜索 `query`；若设置 `recursive=true`，也会搜索子文件夹。 |
| gdrive-mime-type | 搜索指定 `mime_type` 的文件。 |
| gdrive-mime-type-in-folder | 在 `folder_id` 中搜索指定 `mime_type` 的文件。 |
| gdrive-query-with-mime-type | 在指定 `mime_type` 的文件中搜索 `query`。 |
| gdrive-query-with-mime-type-and-folder | 在 `folder_id` 中指定 `mime_type` 的文件内搜索 `query`。 |

```python
loader = GoogleDriveLoader(
    folder_id=folder_id,
    recursive=False,
    template="gdrive-query",  # Default template to use
    query="machine learning",
    num_results=2,  # Maximum number of file to load
    supportsAllDrives=False,  # GDrive `list()` parameter
)
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

也可以自定义搜索模式。

```python
from langchain_core.prompts.prompt import PromptTemplate

loader = GoogleDriveLoader(
    folder_id=folder_id,
    recursive=False,
    template=PromptTemplate(
        input_variables=["query", "query_name"],
        template="fullText contains '{query}' and name contains '{query_name}' and trashed=false",
    ),  # Default template to use
    query="machine learning",
    query_name="ML",
    num_results=2,  # Maximum number of file to load
)
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

转换为 Markdown 时支持：
* 项目符号列表
* 链接
* 表格
* 标题

将 `return_link` 属性设为 `True` 即可导出链接。

#### Google 幻灯片和表格的加载模式 {#modes-for-gslide-and-gsheet}

mode 参数接受以下值：

* "document"：返回各文档的正文。
* "snippets"：返回各文件的说明（来自 Google Drive 文件的元数据）。

`gslide_mode` 参数接受以下值：

* "single"：生成一份文档，用 &lt;PAGE BREAK&gt; 分隔页面。
* "slide"：每张幻灯片生成一份文档。
* "elements"：每个元素生成一份文档。

```python
loader = GoogleDriveLoader(
    template="gdrive-mime-type",
    mime_type="application/vnd.google-apps.presentation",  # Only GSlide files
    gslide_mode="slide",
    num_results=2,  # Maximum number of file to load
)
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

`gsheet_mode` 参数接受以下值：
* `"single"`：每行生成一份文档。
* `"elements"`：生成一份包含 Markdown 表格和 &lt;PAGE BREAK&gt; 标记的文档。

```python
loader = GoogleDriveLoader(
    template="gdrive-mime-type",
    mime_type="application/vnd.google-apps.spreadsheet",  # Only GSheet files
    gsheet_mode="elements",
    num_results=2,  # Maximum number of file to load
)
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```

### 进阶用法 {#advanced-usage}

Google Drive 的文件元数据都包含 description 字段，可用于存储文档摘要或其他已建立索引的标签（参见 `lazy_update_description_with_summary()` 方法）。

使用 `mode="snippet"` 时，正文中只会包含说明；否则该字段保存在 `metadata['summary']` 中。

有时需要按特定条件选择文件，可用筛选器从文件名中提取相关信息。

一次可能返回很多文档，无需将它们同时放在内存里。可用惰性加载方法逐份获取文档。优先使用复杂查询而非递归搜索；启用 `recursive=True` 后，需要对每个文件夹执行一次查询。

```python
import os

loader = GoogleDriveLoader(
    gdrive_api_file=os.environ["GOOGLE_ACCOUNT_FILE"],
    num_results=2,
    template="gdrive-query",
    filter=lambda search, file: "#test" not in file.get("description", ""),
    query="machine learning",
    supportsAllDrives=False,
)
for doc in loader.load():
    print("---")
    print(doc.page_content.strip()[:60] + "...")
```
