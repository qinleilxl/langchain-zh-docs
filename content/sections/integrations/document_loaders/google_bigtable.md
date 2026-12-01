---
title: "Google bigtable integration"
titleZh: "Google Bigtable 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_bigtable"
status: "translated"
descriptionZh: "通过 LangChain Python 集成 Google Bigtable 文档加载器。"
integration:
  name: Google bigtable
  pypi: langchain-google-bigtable
---

# Google Bigtable 文档加载器集成


> [Bigtable](https://cloud.google.com/bigtable) 是一种键值与宽列存储，适合快速访问结构化、半结构化或非结构化数据。借助 Bigtable 的 LangChain 集成，你可以为现有数据库应用添加 AI 功能。

本笔记本介绍如何在 [Bigtable](https://cloud.google.com/bigtable) 中使用 `BigtableLoader` 和 `BigtableSaver` [保存、加载和删除 LangChain 文档](/oss/integrations/document_loaders)。

如需了解此软件包的更多信息，请访问 [GitHub](https://github.com/googleapis/langchain-google-bigtable-python/)。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-bigtable-python/blob/main/docs/document_loader.ipynb)

## 准备工作 {#before-you-begin}

运行此笔记本前，请完成以下步骤：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Bigtable API](https://console.cloud.google.com/flows/enableapi?apiid=bigtable.googleapis.com)
* [创建 Bigtable 实例](https://cloud.google.com/bigtable/docs/creating-instance)
* [创建 Bigtable 表](https://cloud.google.com/bigtable/docs/managing-tables)
* [创建 Bigtable 访问凭据](https://developers.google.com/workspace/guides/create-credentials)

确认此笔记本的运行环境能够访问数据库后，请填入以下值并运行该单元格，再运行示例脚本。

```python
# @markdown Please specify an instance and a table for demo purpose.
INSTANCE_ID = "my_instance"  # @param {type:"string"}
TABLE_ID = "my_table"  # @param {type:"string"}
```

### 🦜🔗 安装库 {#-library-installation}

此集成位于独立的软件包 `langchain-google-bigtable` 中，因此需要先安装该软件包。

```python
pip install -upgrade --quiet langchain-google-bigtable
```

**仅限 Colab**：取消注释并运行下面的单元格，或使用按钮重启内核。如果使用 Gemini Enterprise Agent Platform Workbench，可通过顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### 设置 Google Cloud 项目 {#set-your-google-cloud-project}

设置 Google Cloud 项目后，即可在此笔记本中使用 Google Cloud 资源。

如果你不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅支持文档：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 身份验证 {#authentication}

使用登录此笔记本的 IAM 用户向 Google Cloud 进行身份验证，以访问你的 Google Cloud 项目。

* 如果在 Colab 中运行此笔记本，请运行下面的单元格后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Gemini Enterprise Agent Platform Workbench 设置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

## 基本用法 {#basic-usage}

### 使用文档保存器 {#using-the-saver}

使用 `BigtableSaver.add_documents(<documents>)` 保存 LangChain 文档。初始化 `BigtableSaver` 类时，需要提供两个参数：

1. `instance_id`：Bigtable 实例的 ID。
1. `table_id`：Bigtable 中用于保存 LangChain 文档的表名。

```python
from langchain_core.documents import Document
from langchain_google_bigtable import BigtableSaver

test_docs = [
    Document(
        page_content="Apple Granny Smith 150 0.99 1",
        metadata={"fruit_id": 1},
    ),
    Document(
        page_content="Banana Cavendish 200 0.59 0",
        metadata={"fruit_id": 2},
    ),
    Document(
        page_content="Orange Navel 80 1.29 1",
        metadata={"fruit_id": 3},
    ),
]

saver = BigtableSaver(
    instance_id=INSTANCE_ID,
    table_id=TABLE_ID,
)

saver.add_documents(test_docs)
```

### 从 Bigtable 查询文档 {#querying-for-documents-from-bigtable}

有关连接 Bigtable 表的详细信息，请参阅 [Python SDK 文档](https://cloud.google.com/python/docs/reference/bigtable/latest/client)。

#### 从表中加载文档 {#load-documents-from-table}

使用 `BigtableLoader.load()` 或 `BigtableLoader.lazy_load()` 加载 LangChain 文档。`lazy_load` 返回一个生成器，仅在迭代时查询数据库。初始化 `BigtableLoader` 类时，需要提供以下参数：

1. `instance_id`：Bigtable 实例的 ID。
1. `table_id`：Bigtable 中用于保存 LangChain 文档的表名。

```python
from langchain_google_bigtable import BigtableLoader

loader = BigtableLoader(
    instance_id=INSTANCE_ID,
    table_id=TABLE_ID,
)

for doc in loader.lazy_load():
    print(doc)
    break
```

### 删除文档 {#delete-documents}

使用 `BigtableSaver.delete(<documents>)` 从 Bigtable 表中删除一组 LangChain 文档。

```python
from langchain_google_bigtable import BigtableSaver

docs = loader.load()
print("Documents before delete: ", docs)

onedoc = test_docs[0]
saver.delete([onedoc])
print("Documents after delete: ", loader.load())
```

## 高级用法 {#advanced-usage}

### 限制返回的行 {#limiting-the-returned-rows}

有两种方式可以限制返回的行：

1. 使用[过滤器](https://cloud.google.com/python/docs/reference/bigtable/latest/row-filters)
2. 使用[行集合 row_set](https://cloud.google.com/python/docs/reference/bigtable/latest/row-set#google.cloud.bigtable.row_set.RowSet)

```python
import google.cloud.bigtable.row_filters as row_filters

filter_loader = BigtableLoader(
    INSTANCE_ID, TABLE_ID, filter=row_filters.ColumnQualifierRegexFilter(b"os_build")
)


from google.cloud.bigtable.row_set import RowSet

row_set = RowSet()
row_set.add_row_range_from_keys(
    start_key="phone#4c410523#20190501", end_key="phone#4c410523#201906201"
)

row_set_loader = BigtableLoader(
    INSTANCE_ID,
    TABLE_ID,
    row_set=row_set,
)
```

### 自定义客户端 {#custom-client}

默认创建的客户端仅设置 admin=True。若要使用非默认配置，可向构造函数传入[自定义客户端](https://cloud.google.com/python/docs/reference/bigtable/latest/client#class-googlecloudbigtableclientclientprojectnone-credentialsnone-readonlyfalse-adminfalse-clientinfonone-clientoptionsnone-adminclientoptionsnone-channelnone)。

```python
from google.cloud import bigtable

custom_client_loader = BigtableLoader(
    INSTANCE_ID,
    TABLE_ID,
    client=bigtable.Client(...),
)
```

### 自定义正文 {#custom-content}

BigtableLoader 默认从名为 `langchain` 的列族中读取 `content` 列，并假定其中的值采用 UTF-8 编码。可以按如下方式更改这些默认设置：

```python
from langchain_google_bigtable import Encoding

custom_content_loader = BigtableLoader(
    INSTANCE_ID,
    TABLE_ID,
    content_encoding=Encoding.ASCII,
    content_column_family="my_content_family",
    content_column_name="my_content_column_name",
)
```

### 元数据映射 {#metadata-mapping}

默认情况下，[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象的 `metadata` 映射仅包含一个键 `rowkey`，其值为当前行的行键。要添加更多条目，请使用 metadata_mapping。

```python
import json

from langchain_google_bigtable import MetadataMapping

metadata_mapping_loader = BigtableLoader(
    INSTANCE_ID,
    TABLE_ID,
    metadata_mappings=[
        MetadataMapping(
            column_family="my_int_family",
            column_name="my_int_column",
            metadata_key="key_in_metadata_map",
            encoding=Encoding.INT_BIG_ENDIAN,
        ),
        MetadataMapping(
            column_family="my_custom_family",
            column_name="my_custom_column",
            metadata_key="custom_key",
            encoding=Encoding.CUSTOM,
            custom_decoding_func=lambda input: json.loads(input.decode()),
            custom_encoding_func=lambda input: str.encode(json.dumps(input)),
        ),
    ],
)
```

### 将 JSON 用作元数据 {#metadata-as-json}

如果 Bigtable 中某一列含有要添加到输出文档元数据的 JSON 字符串，可以向 BigtableLoader 提供以下参数。请注意，`metadata_as_json_encoding` 的默认值为 UTF-8。

```python
metadata_as_json_loader = BigtableLoader(
    INSTANCE_ID,
    TABLE_ID,
    metadata_as_json_encoding=Encoding.ASCII,
    metadata_as_json_family="my_metadata_as_json_family",
    metadata_as_json_name="my_metadata_as_json_column_name",
)
```

### 自定义 BigtableSaver {#customize-bigtablesaver}

与 BigtableLoader 类似，也可以自定义 BigtableSaver。

```python
saver = BigtableSaver(
    INSTANCE_ID,
    TABLE_ID,
    client=bigtable.Client(...),
    content_encoding=Encoding.ASCII,
    content_column_family="my_content_family",
    content_column_name="my_content_column_name",
    metadata_mappings=[
        MetadataMapping(
            column_family="my_int_family",
            column_name="my_int_column",
            metadata_key="key_in_metadata_map",
            encoding=Encoding.INT_BIG_ENDIAN,
        ),
        MetadataMapping(
            column_family="my_custom_family",
            column_name="my_custom_column",
            metadata_key="custom_key",
            encoding=Encoding.CUSTOM,
            custom_decoding_func=lambda input: json.loads(input.decode()),
            custom_encoding_func=lambda input: str.encode(json.dumps(input)),
        ),
    ],
    metadata_as_json_encoding=Encoding.ASCII,
    metadata_as_json_family="my_metadata_as_json_family",
    metadata_as_json_name="my_metadata_as_json_column_name",
)
```
