---
title: "Oracle AI vector search generate integration"
titleZh: "Oracle AI 向量搜索：嵌入生成集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/oracleai"
status: "translated"
descriptionZh: "使用 LangChain Python 通过 Oracle AI Vector Search 生成嵌入。"
integration:
  name: Oracle AI vector search generate
  pypi: langchain-oracledb
---

# Oracle AI 向量搜索：嵌入生成集成

Oracle AI Database 支持按**含义**（语义）查询数据的 AI 工作负载，而不限于关键词匹配。它在同一系统内结合**对非结构化内容的语义搜索**与**对业务数据的关系筛选**。这样就能构建 RAG 等检索流程，无需引入单独的向量数据库，也不必把数据分散到多个平台。

本指南演示如何使用 `OracleEmbeddings` 为内容生成嵌入。

> **为什么在 Oracle 内部或通过 Oracle 生成嵌入？**
>
> 可以让数据治理和运行保障（安全、事务、可用性）与 AI 工作流保持在同一环境，并按需选择适合自身环境的嵌入提供方和模型。

### 前置条件 {#prerequisites}

安装 `langchain-oracledb`。`python-oracledb` 驱动会作为依赖自动安装。

请选择 pip 或 uv：

```bash pip
pip install -qU langchain-oracledb
```

```bash uv
uv add langchain-oracledb
```

### 连接 Oracle Database {#connect-to-oracle-database}

以下示例展示如何连接 Oracle Database。默认情况下，python-oracledb 以 Thin 模式直接连接数据库，不需要 Oracle Client 库。加载 Oracle Client 库后可使用额外功能，此时 python-oracledb 运行在 Thick 模式。两种模式都全面支持 Python Database API 2.0 规范。各模式支持的功能见[功能对照指南](https://python-oracledb.readthedocs.io/en/latest/user_guide/appendix_a.html#featuresummary)。如果无法使用 Thin 模式，可以改用 Thick 模式。

```python
import sys

import oracledb

# Please update with your username, password, hostname, port and service_name
username = "<username>"
password = "<password>"
dsn = "<hostname>:<port>/<service_name>"

connection = oracledb.connect(user=username, password=password, dsn=dsn)
print("Connection successful!")
```

可以在数据库内生成嵌入，也可以选用 OCI Generative AI、Hugging Face 或 OpenAI 等第三方服务。若使用第三方服务，必须创建包含所需认证信息的凭据。若将提供方设为 `database`，则需将 ONNX 模型载入 Oracle Database 来生成嵌入。

### 加载 ONNX 模型 {#load-onnx-model}

Oracle 支持多种嵌入提供方，可选择数据库内置方案，也可以使用 OCIGENAI、Hugging Face 等第三方服务。生成和管理嵌入的方式取决于所选提供方。

> [!IMPORTANT]
> 如果选择在数据库内生成嵌入，必须向 Oracle Database 上传 ONNX 模型。选择第三方提供方则不需要上传模型。

在 Oracle 中直接使用 ONNX 模型的一个重要优势是，无需向第三方传输数据，既能提高安全性，也能改善性能。此方案还能避免网络或 REST API 调用常见的延迟。

以下代码演示如何将 ONNX 模型上传到 Oracle Database：

```python
from langchain_oracledb.embeddings.oracleai import OracleEmbeddings

# Update the directory and file names for your ONNX model
# make sure that you have onnx file in the system
onnx_dir = "DEMO_DIR"
onnx_file = "tinybert.onnx"
model_name = "demo_model"

try:
    OracleEmbeddings.load_onnx_model(conn, onnx_dir, onnx_file, model_name)
    print("ONNX model loaded.")
except Exception as e:
    print("ONNX model loading failed!")
    sys.exit(1)
```

### 创建凭据 {#create-credential}

选择通过第三方提供方来生成嵌入时，必须创建凭据以安全访问其端点。

> [!IMPORTANT]
> 如果将提供方设为 `database`，生成嵌入时无需凭据。如果选用第三方提供方，则必须创建该提供方所需的凭据。

下面是一个示例：

```python
try:
    cursor = conn.cursor()
    cursor.execute(
        """
       declare
           jo json_object_t;
       begin
           -- HuggingFace
           dbms_vector_chain.drop_credential(credential_name  => 'HF_CRED');
           jo := json_object_t();
           jo.put('access_token', '<access_token>');
           dbms_vector_chain.create_credential(
               credential_name   =>  'HF_CRED',
               params            => json(jo.to_string));

           -- OCIGENAI
           dbms_vector_chain.drop_credential(credential_name  => 'OCI_CRED');
           jo := json_object_t();
           jo.put('user_ocid','<user_ocid>');
           jo.put('tenancy_ocid','<tenancy_ocid>');
           jo.put('compartment_ocid','<compartment_ocid>');
           jo.put('private_key','<private_key>');
           jo.put('fingerprint','<fingerprint>');
           dbms_vector_chain.create_credential(
               credential_name   => 'OCI_CRED',
               params            => json(jo.to_string));
       end;
       """
    )
    cursor.close()
    print("Credentials created.")
except Exception as ex:
    cursor.close()
    raise
```

### 生成嵌入 {#generate-embeddings}

Oracle AI Vector Search 提供多种生成嵌入的方式，可以使用本地托管的 ONNX 模型，也可以调用第三方 API。各种方式的完整配置步骤见 [Oracle AI Vector Search 指南](https://docs.oracle.com/en/database/oracle/oracle-database/23/arpls/dbms_vector_chain1.html#GUID-C6439E94-4E86-4ECD-954E-4B73D53579DE)。

> [!NOTE]
> 使用第三方提供方生成嵌入时，可能需要配置代理。使用 ONNX 模型的 `database` 提供方不需要这一步。

```python
# proxy to be used when we instantiate summary and embedder object
proxy = "<proxy>"
```

以下示例演示如何生成嵌入：

```python
from langchain_oracledb.embeddings.oracleai import OracleEmbeddings
from langchain_core.documents import Document

"""
# using ocigenai
embedder_params = {
    "provider": "ocigenai",
    "credential_name": "OCI_CRED",
    "url": "https://inference.generativeai.us-chicago-1.oci.oraclecloud.com/20231130/actions/embedText",
    "model": "cohere.embed-english-light-v3.0",
}

# using huggingface
embedder_params = {
    "provider": "huggingface",
    "credential_name": "HF_CRED",
    "url": "https://api-inference.huggingface.co/pipeline/feature-extraction/",
    "model": "sentence-transformers/all-MiniLM-L6-v2",
    "wait_for_model": "true"
}
"""

# using ONNX model loaded to Oracle Database
embedder_params = {"provider": "database", "model": "demo_model"}

# If a proxy is not required for your environment, you can omit the 'proxy' parameter below
embedder = OracleEmbeddings(conn=conn, params=embedder_params, proxy=proxy)
embed = embedder.embed_query("Hello World!")

""" verify """
print(f"Embedding generated by OracleEmbeddings: {embed}")
```

### 端到端演示 {#end-to-end-demo}

如需使用 Oracle AI Vector Search 构建完整的 RAG 流程，请参阅 [Oracle AI Vector Search 端到端演示](https://github.com/langchain-ai/langchain/blob/v0.3/cookbook/oracleai_demo.ipynb)。
