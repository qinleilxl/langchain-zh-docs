---
title: "Egnyte"
titleZh: "Egnyte 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/egnyte"
status: "translated"
---

# Egnyte 集成

[Egnyte](https://www.egnyte.com) 是一个云端内容协作和文件共享平台，让组织可以安全地存储、共享和治理文件。它将云内容管理与高级安全、合规及 AI 搜索功能相结合。

此软件包提供 Egnyte 混合搜索 API 的 LangChain 集成，结合语义搜索和关键词搜索，帮助你在自己的 Egnyte 实例中查找和检索文档。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install -U egnyte-langchain-connector
```

```bash uv
uv add egnyte-langchain-connector
```

# egnyte-langchain-connector {#egnyte-langchain-connector}

此软件包包含 Egnyte 的 LangChain 集成。更多信息请参阅 [Egnyte 开发者文档](https://developers.egnyte.com/)。

## 前提条件 {#prerequisites}

要接入 Egnyte，需要：

* 一个 Egnyte 账号。如果你不是 Egnyte 客户，或希望在生产实例之外进行测试，可以使用[免费的开发者账号](https://developers.egnyte.com/member/register)。
* 一个 Egnyte 应用。需要在[开发者控制台](https://developers.egnyte.com/)配置，并启用适当的权限范围。
* 管理员需要启用此应用。

## 身份验证 {#authentication}

`egnyte-langchain-connector` 软件包使用 Egnyte 用户令牌进行 Bearer 身份验证。

### 生成用户令牌 {#generating-a-user-token}

按以下步骤生成用于验证身份的 Egnyte 用户令牌：

1. **注册开发者账号**
   - 访问 [Egnyte 开发者注册页面](https://developers.egnyte.com/member/register)
   - 创建免费的开发者账号。

2. **生成用户令牌**
   - 参照[公共 API 身份验证指南](https://developers.egnyte.com/docs/read/Public_API_Authentication)，用你的 API 密钥生成用户令牌。
   - **重要：** 生成令牌时使用 `Egnyte.ai` 权限范围，以便正常访问 AI 搜索功能。

### 使用令牌 {#using-the-token}

可将令牌直接传给检索器：

```python
import getpass

egnyte_user_token = getpass.getpass("Enter your Egnyte User Token: ")
domain = "company.egnyte.com"  # Your Egnyte domain (without https://)
```

也可以使用环境变量：

```python
import os
from dotenv import load_dotenv

load_dotenv()

egnyte_user_token = os.getenv("EGNYTE_USER_TOKEN")
domain = os.getenv("EGNYTE_DOMAIN")
```

## 检索器 {#retrievers}

### EgnyteRetriever {#egnyteretriever}

[查看使用示例](/oss/integrations/retrievers/egnyte)

```python
from langchain_egnyte import EgnyteRetriever

retriever = EgnyteRetriever(domain="company.egnyte.com")
```

## 实用工具 {#utilities}

### EgnyteSearchOptions {#egnytesearchoptions}

配置高级搜索参数：

```python
from langchain_egnyte import EgnyteSearchOptions

search_options = EgnyteSearchOptions(
    limit=50,
    folderPath="/policies",
    excludeFolderPaths=["/temp", "/archive"],
    createdAfter=1640995200000,  # Unix timestamp in milliseconds
    createdBefore=1672531200000
)
```

## 帮助 {#help}

如有疑问，请查阅 [Egnyte 开发者文档](https://developers.egnyte.com/)，或在开发者社区联系团队。
