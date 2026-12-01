---
title: "Box integrations"
titleZh: "Box 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/box"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Box。"
---

# Box 集成

[Box](https://box.com) 是一个智能内容云平台。
组织可借助这一平台加强协作、管理完整的内容生命周期、保护关键内容，
并通过企业 AI 改造业务流程。Box 成立于 2005 年，帮助
阿斯利康、仲量联行、摩根士丹利和 Nationwide 等全球知名组织简化工作。

此软件包提供多种方式，将 Box 内容纳入 AI 工作流。

### 安装与配置 {#installation-and-setup}

```bash pip
pip install -U langchain-box
```

```bash uv
uv add langchain-box
```

# langchain-box {#langchain-box}

此软件包包含 Box 的 LangChain 集成。有关
Box 的详情，请参阅[开发者文档](https://developer.box.com)。

## 前提条件 {#pre-requisites}

接入 Box 前需要准备：

* 一个 Box 实例。如果你还不是 Box 客户，可以注册
[免费的开发者账号](https://account.box.com/signup/n/developer#ty9l3)。
* 一个 Box 应用。请参阅
[如何创建应用](https://developer.box.com/guides/getting-started/first-application/)。
* 应用须在 Box 实例中获得管理员批准。
如果你使用免费开发者账号，你本人就是管理员。
[授权你的应用](https://developer.box.com/guides/authorization/custom-app-approval/#manual-approval)。

## 身份验证 {#authentication}

`box-langchain` 软件包提供多种身份验证方式。
最简单的是用开发者令牌，可在
[Box 开发者控制台](https://account.box.com/developers/console)
的配置界面找到。此令牌专为开发设计，有效期仅为 1 小时。
可以将令牌设置为环境变量
`BOX_DEVELOPER_TOKEN`，直接传给加载器，或使用
`BoxAuth` 身份验证辅助类。

下文介绍如何将令牌直接传给加载器。

### BoxAuth 辅助类 {#boxauth-helper-class}

`BoxAuth` 支持以下身份验证方式：

* 令牌：可以是开发者令牌，也可以是通过 Box SDK 生成的任意令牌。
* 通过服务账号使用 JWT。
* 通过指定用户使用 JWT。
* 通过服务账号使用 CCG。
* 通过指定用户使用 CCG。

> [!NOTE]
>
> **如果使用 JWT 身份验证，需要从 Box 开发者控制台下载配置。**
>
> 生成公钥和私钥后，在开发者控制台下载该文件，放在
> 应用的目录结构中。使用辅助类
> `BoxAuth` 时，需要提供此文件的路径。


有关详情，请了解如何
[配置 Box 应用](https://developer.box.com/guides/getting-started/first-application/)，
也可查阅
[Box 身份验证指南](https://developer.box.com/guides/authentication/select/)，
了解 Box 提供的多种身份验证方式。

示例：

**令牌**

```python
from langchain_box.document_loaders import BoxLoader
from langchain_box.utilities import BoxAuth, BoxAuthType

auth = BoxAuth(
    auth_type=BoxAuthType.TOKEN,
    box_developer_token=box_developer_token
)

loader = BoxLoader(
    box_auth=auth,
    ...
)
```

**通过服务账号使用 JWT**

```python
from langchain_box.document_loaders import BoxLoader
from langchain_box.utilities import BoxAuth, BoxAuthType

auth = BoxAuth(
    auth_type=BoxAuthType.JWT,
    box_jwt_path=box_jwt_path
)

loader = BoxLoader(
    box_auth=auth,
    ...
```

**通过指定用户使用 JWT**

```python
from langchain_box.document_loaders import BoxLoader
from langchain_box.utilities import BoxAuth, BoxAuthType

auth = BoxAuth(
    auth_type=BoxAuthType.JWT,
    box_jwt_path=box_jwt_path,
    box_user_id=box_user_id
)

loader = BoxLoader(
    box_auth=auth,
    ...
```

**通过服务账号使用 CCG**

```python
from langchain_box.document_loaders import BoxLoader
from langchain_box.utilities import BoxAuth, BoxAuthType

auth = BoxAuth(
    auth_type=BoxAuthType.CCG,
    box_client_id=box_client_id,
    box_client_secret=box_client_secret,
    box_enterprise_id=box_enterprise_id
)

loader = BoxLoader(
    box_auth=auth,
    ...
```

**通过指定用户使用 CCG**

```python
from langchain_box.document_loaders import BoxLoader
from langchain_box.utilities import BoxAuth, BoxAuthType

auth = BoxAuth(
    auth_type=BoxAuthType.CCG,
    box_client_id=box_client_id,
    box_client_secret=box_client_secret,
    box_user_id=box_user_id
)

loader = BoxLoader(
    box_auth=auth,
    ...
```

如果希望通过授权码流程（authorization_code）使用 OAuth2，请将获取的令牌与 `BoxAuthType.TOKEN` 配合使用。

## 文档加载器 {#document-loaders}

### BoxLoader {#boxloader}

[查看使用示例](https://developer.box.com/)

```python
from langchain_box.document_loaders import BoxLoader

```

## 检索器 {#retrievers}

### BoxRetriever {#boxretriever}

[查看使用示例](/oss/integrations/retrievers/box)

```python
from langchain_box.retrievers import BoxRetriever

```

## Blob 加载器 {#blob-loaders}

### BoxBlobLoader {#boxblobloader}

[查看使用示例](https://developer.box.com/)

```python
from langchain_box.blob_loaders import BoxBlobLoader

```
