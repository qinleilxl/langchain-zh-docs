---
title: "BoxRetriever integration"
titleZh: "BoxRetriever 集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/box"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 BoxRetriever 检索器。"
integration:
  name: BoxRetriever
  pypi: langchain-box
---

# BoxRetriever 集成

本指南介绍如何开始使用 Box [检索器](/oss/deepagents/retrieval)。

## 概览 {#overview}

`BoxRetriever` 类可以从 Box 获取非结构化内容，并以 LangChain 的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 格式返回。你可以通过全文搜索查找文件，也可以使用 Box AI 查询指定文件，得到一个包含 AI 查询结果的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)。后一种用法需要提供包含 Box 文件 ID 的 `List[str]`，例如 `["12345","67890"]`。

> [!INFO]
>
> Box AI 需要 Enterprise Plus 许可证。


没有文本表示形式的文件会被跳过。

### 集成详情 {#integration-details}

1. 使用自有数据（即为自定义文档语料库建立索引并搜索）：

| 检索器 | 自托管 | 云服务 | 软件包 |
| :--- | :--- | :---: | :---: |
| `BoxRetriever` | ❌ | ✅ | `langchain-box` |

## 准备工作 {#setup}

使用 Box 软件包前，请准备以下内容：

* **Box 账号：**如果还不是 Box 客户，或者希望在生产 Box 实例之外测试，可以注册[免费开发者账号](https://account.box.com/signup/n/developer#ty9l3)。
* [Box 应用](https://developer.box.com/guides/getting-started/first-application/)：在[开发者控制台](https://account.box.com/developers/console)中配置应用，并在这里选择认证方式。要使用 Box AI，还需启用 `Manage AI` 权限范围。
* 应用必须[由管理员启用](https://developer.box.com/guides/authorization/custom-app-approval/#manual-approval)。对于免费开发者账号，管理员就是该账号的注册人。

### 凭据 {#credentials}

这些示例采用[令牌认证](https://developer.box.com/guides/authentication/tokens/developer-tokens)。它适用于任意[认证方式](https://developer.box.com/guides/authentication/)，只需通过所选方式获取令牌。有关如何搭配 `langchain-box` 使用其他认证类型，请参阅 [Box 提供商文档](/oss/integrations/providers/box)。

```python
import getpass
import os

box_developer_token = getpass.getpass("Enter your Box Developer Token: ")
```

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

此检索器由 `langchain-box` 包提供：

```python
pip install -qU langchain-box
```

## 实例化 {#instantiation}

现在可以实例化检索器：

## 搜索 {#search}

```python
from langchain_box import BoxRetriever

retriever = BoxRetriever(box_developer_token=box_developer_token)
```

如需更精细地搜索，可以通过一系列选项筛选结果。将 `langchain_box.utilities.SearchOptions` 与 `langchain_box.utilities.SearchTypeFilter` 和 `langchain_box.utilities.DocumentFiles` 枚举搭配使用，可以按创建日期、文件中的搜索位置等条件筛选，甚至可将搜索范围限制在某个文件夹内。

```python
from langchain_box.utilities import BoxSearchOptions, DocumentFiles, SearchTypeFilter

box_folder_id = "260931903795"

box_search_options = BoxSearchOptions(
    ancestor_folder_ids=[box_folder_id],
    search_type_filter=[SearchTypeFilter.FILE_CONTENT],
    created_date_range=["2023-01-01T00:00:00-07:00", "2024-08-01T00:00:00-07:00,"],
    k=200,
    size_range=[1, 1000000],
    updated_data_range=None,
)

retriever = BoxRetriever(
    box_developer_token=box_developer_token, box_search_options=box_search_options
)

retriever.invoke("AstroTech Solutions")
```

```text
[Document(metadata={'source': 'https://dl.boxcloud.com/api/2.0/internal_files/1514555423624/versions/1663171610024/representations/extracted_text/content/', 'title': 'Invoice-A5555_txt'}, page_content='Vendor: AstroTech Solutions\nInvoice Number: A5555\n\nLine Items:\n    - Gravitational Wave Detector Kit: $800\n    - Exoplanet Terrarium: $120\nTotal: $920')]
```

## Box AI {#box-ai}

```python
from langchain_box import BoxRetriever

box_file_ids = ["1514555423624", "1514553902288"]

retriever = BoxRetriever(
    box_developer_token=box_developer_token, box_file_ids=box_file_ids
)
```

## 使用方法 {#usage}

```python
query = "What was the most expensive item purchased"

retriever.invoke(query)
```

```text
[Document(metadata={'source': 'Box AI', 'title': 'Box AI What was the most expensive item purchased'}, page_content='The most expensive item purchased is the **Gravitational Wave Detector Kit** from AstroTech Solutions, which costs **$800**.')]
```

## 引用来源 {#citations}

将 Box AI 与 `BoxRetriever` 搭配使用时，可以返回提示词的答案、Box 在生成答案时使用的引用来源，或同时返回二者。不论采用哪种方式，检索器都返回 `List[Document]` 对象。使用两个 `bool` 参数 `answer` 与 `citations` 进行控制。答案默认是 `True`，引用来源默认是 `False`。如果只需要答案，可省略这两个参数；如果二者都需要，设定 `citations=True` 即可；如果只需要引用来源，设定 `answer=False` 和 `citations=True`。

### 同时获取答案和引用来源 {#get-both}

```python
retriever = BoxRetriever(
    box_developer_token=box_developer_token, box_file_ids=box_file_ids, citations=True
)

retriever.invoke(query)
```

```text
[Document(metadata={'source': 'Box AI', 'title': 'Box AI What was the most expensive item purchased'}, page_content='The most expensive item purchased is the **Gravitational Wave Detector Kit** from AstroTech Solutions, which costs **$800**.'),
 Document(metadata={'source': 'Box AI What was the most expensive item purchased', 'file_name': 'Invoice-A5555.txt', 'file_id': '1514555423624', 'file_type': 'file'}, page_content='Vendor: AstroTech Solutions\nInvoice Number: A5555\n\nLine Items:\n    - Gravitational Wave Detector Kit: $800\n    - Exoplanet Terrarium: $120\nTotal: $920')]
```

### 仅获取引用来源 {#citations-only}

```python
retriever = BoxRetriever(
    box_developer_token=box_developer_token,
    box_file_ids=box_file_ids,
    answer=False,
    citations=True,
)

retriever.invoke(query)
```

```text
[Document(metadata={'source': 'Box AI What was the most expensive item purchased', 'file_name': 'Invoice-A5555.txt', 'file_id': '1514555423624', 'file_type': 'file'}, page_content='Vendor: AstroTech Solutions\nInvoice Number: A5555\n\nLine Items:\n    - Gravitational Wave Detector Kit: $800\n    - Exoplanet Terrarium: $120\nTotal: $920')]
```

## 作为智能体工具使用 {#use-as-an-agent-tool}

和其他检索器一样，BoxRetriever 也可以作为工具添加到 LangGraph 智能体中。

```python
pip install -U langsmith
```

```python
from langchain_classic import hub
from langchain_classic.agents import AgentExecutor, create_openai_tools_agent
from langchain_classic.tools.retriever import create_retriever_tool
from langchain_openai import ChatOpenAI
```

```python
box_search_options = BoxSearchOptions(
    ancestor_folder_ids=[box_folder_id],
    search_type_filter=[SearchTypeFilter.FILE_CONTENT],
    created_date_range=["2023-01-01T00:00:00-07:00", "2024-08-01T00:00:00-07:00,"],
    k=200,
    size_range=[1, 1000000],
    updated_data_range=None,
)

retriever = BoxRetriever(
    box_developer_token=box_developer_token, box_search_options=box_search_options
)

box_search_tool = create_retriever_tool(
    retriever,
    "box_search_tool",
    "This tool is used to search Box and retrieve documents that match the search criteria",
)
tools = [box_search_tool]
```

```python
prompt = hub.pull("hwchase17/openai-tools-agent")
prompt.messages

llm = ChatOpenAI(temperature=0, openai_api_key=openai_key)

agent = create_openai_tools_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools)
```

```text
/Users/shurrey/local/langchain/.venv/lib/python3.11/site-packages/langsmith/client.py:312: LangSmithMissingAPIKeyWarning: API key must be provided when using hosted LangSmith API
  warnings.warn(
```

```python
result = agent_executor.invoke(
    {
        "input": "list the items I purchased from AstroTech Solutions from most expensive to least expensive"
    }
)
```

```python
print(f"result {result['output']}")
```

```text
result The items you purchased from AstroTech Solutions from most expensive to least expensive are:

1. Gravitational Wave Detector Kit: $800
2. Exoplanet Terrarium: $120

Total: $920
```

## 附加字段 {#extra-fields}

所有 Box 连接器都支持从 Box 的 `FileFull` 对象中选取附加字段，作为自定义 LangChain 元数据返回。每个对象都接受一个名为 `extra_fields` 的可选 `List[str]`，其中包含返回对象中的 JSON 键，例如 `extra_fields=["shared_link"]`。

连接器会将指定字段加入集成所需的字段列表，再将结果添加到 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 或 `Blob` 返回的元数据中，例如 `"metadata" : { "source" : "source, "shared_link" : "shared_link" }`。如果该文件没有此字段，其值会以空字符串返回，如 `"shared_link" : ""`。

---

## 获取帮助 {#help}

如果有问题，可以查看我们的[开发者文档](https://developer.box.com)，或到[开发者社区](https://community.box.com)联系我们。
