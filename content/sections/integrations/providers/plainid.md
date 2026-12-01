---
title: "PlainID integrations"
titleZh: "PlainID 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/plainid"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 PlainID。"
---

# PlainID 集成

[PlainID](https://www.plainid.com/) 支持基于策略的授权（PBAC）和集中式策略执行。借助此集成，你可以在 LangChain 应用的大语言模型调用链的不同阶段实施细粒度访问控制。

使用 `langchain-plainid` 可以：
- **筛选 RAG 数据：** 根据用户权限动态筛选从向量存储中检索到的文档，确保用户只能看到获准访问的数据。
- **对提示进行授权：** 根据查询*类别*，控制用户或租户是否有权*调用*某条链或某个工具。
- **匿名化数据：** 按照 PlainID 中定义的策略，检测响应中的个人可识别信息（PII）或其他敏感实体，并进行匿名化（遮盖或加密）。

## 安装 {#installation}

先安装合作伙伴软件包：

```bash pip
pip install langchain_plainid
```

## 配置 {#setup}

接下来，用你的 PlainID 租户凭据配置提供商。你需要客户端 ID、客户端密钥和基础 URL。

可将这些值设置为环境变量：

```bash Environment Variables
export PLAINID_CLIENT_ID="your-client-id"
export PLAINID_CLIENT_SECRET="your-client-secret"
export PLAINID_BASE_URL="[https://platform-product.us1.plainid.io](https://platform-product.us1.plainid.io)"
```

如果实例化时没有显式提供凭据，所有组件都会自动使用这些环境变量。

## 用法 {#usage}

该软件包提供三个主要组件来执行授权：

### 筛选 RAG 数据 {#rag-data-filtering}

`PlainIDRetriever` 封装现有的向量存储检索器。它根据用户身份从 PlainID 获取授权筛选条件，并将其应用到向量存储查询中。这样，在文档作为上下文送入大语言模型*之前*，就会筛除不符合条件的文档。

此示例假定你已配置 `PlainIDPermissionsProvider`（如通过环境变量配置），并已设置 `PlainIDRetrieverFilterProvider`。

### 提示授权 {#prompt-authorization}

可把 `PlainIDCategorizer` 放在链的开头，以判断用户的*意图*是否获准。它先对输入提示分类（例如 “HR”“Finance” 或 “Contract”），然后向 PlainID 查询用户是否有权询问该类别的问题。如果没有授权，则抛出 `ValueError`。

### 匿名化个人可识别信息 {#pii-anonymization}

可把 `PlainIDAnonymizer` 放在链的末尾，以检查大语言模型的响应。它通过 `presidio` 检测个人可识别信息（例如 “PERSON”“PHONE_NUMBER”），再向 PlainID 查询应根据策略将其遮盖（`MASK`）还是加密（`ENCRYPT`）。

有关详情和完整示例，请参阅 [langchain_plainid 的 PyPI 页面](https://pypi.org/project/langchain_plainid/)。
