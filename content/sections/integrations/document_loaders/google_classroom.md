---
title: "Google Classroom integration"
titleZh: "Google Classroom 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_classroom"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Classroom 文档加载器。"
integration:
  name: Google Classroom
  pypi: langchain-google-classroom
---

# Google Classroom 文档加载器集成


> [Google Classroom](https://edu.google.com/workspace-for-education/classroom/) 是 Google 为 Google Workspace for Education 开发的免费学习管理系统，帮助教师管理课程、作业和沟通。

本页介绍如何通过 `GoogleClassroomLoader` 从 Google Classroom 加载数据。加载器通过 [Classroom API](https://developers.google.com/classroom) 获取课程、作业（courseWork）、公告、课程资料、学生提交内容、评分标准、主题和班级名册，并将每一项转换为一个 LangChain `Document`。

如果课堂条目包含文件附件，加载器会自动从 Google Drive 下载并解析。支持 PDF、DOCX、CSV、纯文本、Google 文档、表格、幻灯片及图像。

有关软件包的更多信息，请参阅 [GitHub 仓库](https://github.com/ayanokojix21/langchain-google-classroom)。

## 概览 {#overview}

| 类 | 软件包 | 可序列化 |
|:------|:--------|:-------------|
| `GoogleClassroomLoader` | [`langchain-google-classroom`](https://pypi.org/project/langchain-google-classroom/) | ✅ |

### 集成详情 {#integration-details}

| 来源 | 文档惰性加载 | 异步支持 |
|:-------|:---------------------:|:-------------:|
| `GoogleClassroomLoader` | ✅ | ✅ |

## 前提条件 {#prerequisites}

使用此加载器需要：

1. 一个 [Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)。
2. 已启用 [Classroom API](https://console.cloud.google.com/apis/library/classroom.googleapis.com)。
3. 已启用 [Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com)（用于文件附件）。
4. 以下任一身份验证方式：
   - **OAuth 2.0 凭据**，适用于个人 Google 帐号或测试。
   - **服务账号凭据**，适用于生产环境中的 Google Workspace 域。

## 安装 {#installation}

安装集成软件包：

```bash
pip install -qU langchain-google-classroom
```

若要解析 PDF 和 DOCX 附件，请安装可选依赖 `parsers`：

```bash
pip install -qU "langchain-google-classroom[parsers]"
```

## 凭据 {#credentials}

### 方式 A：OAuth 2.0（个人帐号） {#option-a-oauth-2-0-personal-accounts}

1. 在 [Google Cloud 控制台](https://console.cloud.google.com/apis/credentials) 中创建一个 **OAuth 2.0 客户端 ID**（应用类型选桌面应用）。
2. 下载客户端密钥文件，并在工作目录中将其保存为 `credentials.json`。
3. 首次运行时，浏览器会打开授权窗口。获得的令牌会缓存到 `token.json`，供后续运行使用。

```python
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader()
# Opens browser for OAuth consent on first run
docs = loader.load()
```

### 方式 B：服务账号（Google Workspace） {#option-b-service-account-google-workspace}

1. 在 [Google Cloud 控制台](https://console.cloud.google.com/iam-admin/serviceaccounts) 中创建服务账号。
2. 为该服务账号启用[全域委派](https://developers.google.com/identity/protocols/oauth2/service-account#delegatingauthority)。
3. 下载密钥文件，将其保存为 `service_account.json`。

```python
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    service_account_file="service_account.json",
)
docs = loader.load()
```

## 实例化 {#instantiation}

```python
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    course_ids=["123456789"],  # Optional: specific courses. Loads all if omitted.
    load_assignments=True,     # courseWork items (default: True)
    load_announcements=True,   # announcements (default: True)
    load_materials=True,       # courseWorkMaterials (default: True)
    load_attachments=True,     # resolve Drive file attachments (default: True)
)
```

### 构造函数参数 {#constructor-parameters}

| 参数 | 类型 | 默认值 | 说明 |
|:----------|:-----|:--------|:------------|
| `course_ids` | `list[str]` 或 `None` | `None` | 要加载的课程 ID；为 `None` 时加载所有可访问的课程。 |
| `load_assignments` | `bool` | `True` | 加载作业（courseWork）条目。 |
| `load_announcements` | `bool` | `True` | 加载公告。 |
| `load_materials` | `bool` | `True` | 加载课程资料（courseWork materials）。 |
| `load_attachments` | `bool` | `True` | 下载并逐个返回 Drive 文件附件。 |
| `parse_attachments` | `bool` | `True` | 使用内置解析器解析附件内容。安装 `langchain-google-classroom[parsers]` 以支持 PDF 和 DOCX，或设为 `parse_attachments=False` 跳过解析。 |
| `file_parser_cls` | `type[BaseBlobParser]` 或 `None` | `None` | 用于替代内置解析器的自定义附件解析类。 |
| `load_submissions` | `bool` | `False` | 加载学生提交内容，并自动添加所需权限范围。 |
| `load_topics` | `bool` | `False` | 加载课程主题，并自动添加所需权限范围。 |
| `load_roster` | `bool` | `False` | 加载学生和教师名册，并自动添加所需权限范围。 |
| `load_images` | `bool` | `False` | 处理图像附件（需要 `vision_model`）。 |
| `vision_model` | `BaseChatModel` 或 `None` | `None` | 支持视觉的 LLM，用于理解 PDF 内嵌图像和图像文件。 |
| `max_file_size` | `int` | `50000000` | 附件的最大字节数，超过则跳过。 |
| `service_account_file` | `str` 或 `None` | `None` | 服务账号密钥 JSON 文件的路径。 |
| `token_file` | `str` 或 `None` | `None` | 缓存 OAuth 令牌的 JSON 文件路径。 |
| `client_secrets_file` | `str` 或 `None` | `None` | OAuth 客户端密钥 JSON 文件的路径。 |

## 加载文档 {#load-documents}

使用 `load()` 一次性获取全部文档：

```python
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    course_ids=["123456789"],
)
docs = loader.load()
print(f"Loaded {len(docs)} documents")
```

每个 `Document` 都包含结构化的 `page_content` 和丰富的 `metadata`：

```python
doc = docs[0]
print(doc.page_content[:200])
print(doc.metadata)
```

```python
# Example metadata
{
    "source": "google_classroom",
    "content_type": "assignment",
    "course_id": "123456789",
    "course_name": "Introduction to Computer Science",
    "title": "Week 3: Data Structures",
    "created_time": "2025-03-15T10:30:00.000Z",
    "updated_time": "2025-03-15T10:30:00.000Z",
    "alternate_link": "https://classroom.google.com/...",
}
```

## 惰性加载 {#lazy-loading}

对于大型课程或内存有限的环境，使用 `lazy_load()` 以流式方式逐个加载文档：

```python
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    course_ids=["123456789"],
)

for doc in loader.lazy_load():
    print(f"[{doc.metadata['content_type']}] {doc.metadata.get('title', '')}")
```

## 异步加载 {#async-loading}

加载器支持通过 `alazy_load()` 异步迭代：

```python
import asyncio
from langchain_google_classroom import GoogleClassroomLoader


async def main():
    loader = GoogleClassroomLoader(
        course_ids=["123456789"],
    )
    docs = []
    async for doc in loader.alazy_load():
        docs.append(doc)
    return docs


docs = asyncio.run(main())
```

## 加载其他类型的数据 {#loading-additional-data-types}

### 学生提交内容 {#student-submissions}

```python
loader = GoogleClassroomLoader(
    course_ids=["123456789"],
    load_submissions=True,
)
docs = loader.load()
# Includes documents with content_type="submission"
```

### 课程主题 {#topics}

```python
loader = GoogleClassroomLoader(
    course_ids=["123456789"],
    load_topics=True,
)
docs = loader.load()
# Includes documents with content_type="topic"
```

### 班级名册（学生和教师） {#class-roster-students-and-teachers}

```python
loader = GoogleClassroomLoader(
    course_ids=["123456789"],
    load_roster=True,
)
docs = loader.load()
# Includes documents with content_type="student" and content_type="teacher"
```

## 解析文件附件 {#file-attachment-parsing}

当 `load_attachments=True`（默认）时，加载器会找到每条课堂内容的 Google Drive 文件附件，并将其解析为额外的 `Document` 对象。

### 支持的格式 {#supported-formats}

| 格式 | 解析器 | 说明 |
|:-------|:-------|:------|
| PDF | `PDFParser` | 提取文本，也可选择使用视觉 LLM 处理内嵌图像。 |
| DOCX | `DocxParser` | 提取文本和表格。 |
| CSV | `CSVParser` | 每行生成一份文档，格式会考虑表头。 |
| 纯文本 | `TextParser` | 按 UTF-8 解码。 |
| 图像（PNG、JPEG 等） | `ImageParser` | 需要 `vision_model` 和 `load_images=True`。 |
| Google 文档、表格和幻灯片 | 导出后解析 | 通过 Drive API 自动导出为 PDF、CSV 或纯文本。 |

### 使用支持视觉的 LLM 处理图像 {#using-a-vision-llm-for-images}

若要处理图像附件并提取 PDF 页面中的视觉信息，请提供一个支持视觉的模型：

```python
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    course_ids=["123456789"],
    load_attachments=True,
    load_images=True,
    vision_model=ChatGoogleGenerativeAI(model="gemini-4-hydrogen"),
)
docs = loader.load()
```

### 使用自定义文件解析器 {#using-a-custom-file-parser}

可用任意 `BaseBlobParser` 子类代替内置解析器：

```python
from langchain_community.document_loaders.parsers.pdf import PyMuPDFParser
from langchain_google_classroom import GoogleClassroomLoader

loader = GoogleClassroomLoader(
    course_ids=["123456789"],
    file_parser_cls=PyMuPDFParser,
)
docs = loader.load()
```

## API 参考 {#api-reference}

- **PyPI 软件包：** [`langchain-google-classroom`](https://pypi.org/project/langchain-google-classroom/)
- **源代码：** [GitHub](https://github.com/ayanokojix21/langchain-google-classroom)
