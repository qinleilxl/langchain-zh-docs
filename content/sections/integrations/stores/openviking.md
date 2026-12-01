---
title: "OpenVikingStore integration"
titleZh: "OpenVikingStore 集成"
source: "https://docs.langchain.com/oss/python/integrations/stores/openviking"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OpenVikingStore 存储。"
integration:
  name: OpenVikingStore
  pypi: langchain-openviking
---

# OpenVikingStore 集成

`OpenVikingStore` 是由 OpenViking 提供后端支持的 LangGraph [`BaseStore`](https://reference.langchain.com/python/langgraph.store/base/BaseStore)。在 OpenViking 的 HTTP 部署中，它可用来实现跨线程的[长期记忆](/oss/langgraph/stores)。

## 概览 {#overview}

OpenViking 是面向 AI 智能体的上下文数据库。`langchain-openviking` 包中的 `OpenVikingStore` 类将 LangGraph 的值持久化为 OpenViking 内容记录，并为这些记录建立索引，以支持带查询的 `search` 调用。

> [!NOTE]
>
> 本页示例需要 `langchain-openviking>=0.2.0`。


### 集成详情 {#integration-details}

| 类 | 软件包 | 支持本地运行 | JS 支持 | 下载量 | 最新版本 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| [`OpenVikingStore`](https://github.com/volcengine/OpenViking/blob/langchain-openviking@0.2.0/integrations/frameworks/langchain/src/langchain_openviking/store.py) | [`langchain-openviking`](https://pypi.org/project/langchain-openviking/) | ❌ | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-openviking?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-openviking?style=flat-square&label=%20) |

## 设置 {#setup}

使用 `OpenVikingStore` 需要 OpenViking HTTP 部署和 API 密钥。

### 安装 {#installation}

使用 Python 3.10 或更新版本。安装集成时加上 `langgraph` 可选依赖组：

```bash
pip install -qU "langchain-openviking[langgraph]>=0.2.0"
```

### 凭据 {#credentials}

设置 OpenViking URL 和 API 密钥：

```python
from getpass import getpass

OPENVIKING_URL = getpass("OpenViking URL: ")
OPENVIKING_API_KEY = getpass("OpenViking API key: ")
```

## 创建实例 {#instantiation}

使用 OpenViking HTTP 连接配置创建 `OpenVikingStore` 实例：

```python
from langchain_openviking import OpenVikingStore

store = OpenVikingStore(
    url=OPENVIKING_URL,
    api_key=OPENVIKING_API_KEY,
    auth_mode="api_key",
)
```

`root_uri` 默认为 `viking://~/memories/langgraph_store`。OpenViking 服务器必须支持 `viking://~` 主目录别名，该别名会解析为已验证用户的空间。若要指定某个用户，请将显式 URI `viking://user/<uid>/...` 作为 `root_uri` 传入。

## 用法 {#usage}

调用 `put`，在指定命名空间和键下写入可序列化为 JSON 的映射：

```python
store.put(
    ("users", "ada"),
    "preferences",
    {"color": "azure"},
)
```

调用 `get` 读取存储项：

```python
item = store.get(("users", "ada"), "preferences")
print(item.value)
```

调用 `search` 并指定命名空间前缀。传入 `query` 即可进行语义搜索：

```python
results = store.search(("users",), query="azure", limit=3)
```

若不想为某个值建立语义索引，调用 `put` 时传入 `index=False` 或 `index=[]`。仍然可以用 `get` 读取该值：

```python
store.put(
    ("users", "ada"),
    "preferences",
    {"color": "azure"},
    index=[],
)
```

调用 `delete` 删除某个键：

```python
store.delete(("users", "ada"), "preferences")
```

使用完存储后，关闭其连接：

```python
store.close()
```

在异步代码中，请使用 `await store.aclose()`。还可以通过 `with` 和 `async with` 自动清理。若用 `client=` 传入自建客户端，请自行关闭该客户端。

## API 参考 {#api-reference}

详细说明请参阅 [OpenViking 的 LangChain 和 LangGraph 集成指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/agent-integrations/07-langchain-langgraph.md#langgraph-store)和 [`OpenVikingStore` v0.2.0 源码](https://github.com/volcengine/OpenViking/blob/langchain-openviking@0.2.0/integrations/frameworks/langchain/src/langchain_openviking/store.py)。

另请参阅 [LangGraph 存储集成](/oss/integrations/long-term-memory)列表。
