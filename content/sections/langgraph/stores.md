---
title: "Stores"
titleZh: "存储"
source: "https://docs.langchain.com/oss/python/langgraph/stores"
descriptionZh: "LangGraph 的存储提供跨线程的长期记忆，与按线程持久化状态的检查点保存器互补。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 存储

> LangGraph 的存储提供跨线程的长期记忆，与按线程持久化状态的检查点保存器互补。

存储让智能体可以跨线程保留信息，例如用户偏好、积累的知识，以及一次对话结束后仍要保留的事实。[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)保存的是单个线程的完整图状态，而存储可以保存任意键值数据，供任何线程访问。

![共享状态模型](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/shared_state.png?fit=max\&auto=format\&n=dL5Sn6Cmy9pwtY0V\&q=85\&s=354526fb48c5eb11b4b2684a2df40d6c)

> [!NOTE]
>
> **Agent Server 会自动管理存储**
> 使用 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 时，无需手动实现或配置存储。API 会在后台管理所有存储基础设施。

> [!NOTE]
>
> [InMemoryStore](https://reference.langchain.com/python/langchain-core/stores/InMemoryStore) 适合开发和测试。生产环境请使用支持持久化的存储，如 `PostgresStore`、`MongoDBStore`、`RedisStore` 或 `UpstashStore`。所有实现都继承 [BaseStore](https://reference.langchain.com/python/langchain-core/stores/BaseStore)，节点函数签名应使用它作为类型注解。

> [!NOTE]
>
> 可用服务商的完整列表见[存储集成](https://docs.langchain.com/oss/python/integrations/long-term-memory/index.md)。

## 基本用法 {#basic-usage}

下面的代码片段不使用 LangGraph，单独演示 [InMemoryStore](https://reference.langchain.com/python/langchain-core/stores/InMemoryStore)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.store.memory import InMemoryStore
store = InMemoryStore()
```

记忆按 `tuple` 类型的命名空间组织。下面的示例使用 `(<user_id>, "memories")`。命名空间不限长度，也不限用途，不必与特定用户绑定。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
user_id = "1"
namespace_for_memory = (user_id, "memories")
```

用 `store.put` 将记忆保存到存储的命名空间中。指定前面定义的命名空间，以及表示这条记忆的键值对。键是该记忆的唯一标识符 `memory_id`，值是记忆本身，用字典表示。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
memory_id = str(uuid7())
memory = {"food_preference" : "I like pizza"}
store.put(namespace_for_memory, memory_id, memory)
```

使用 `store.search` 读取命名空间中的记忆。它会将指定用户的记忆作为列表返回，最多返回 `limit` 条，默认值为 `10`。`InMemoryStore` 按插入顺序返回数据项，最近保存的记忆排在最后。其他后端的顺序可能不同，见[列出命名空间中的数据项](#listing-items-in-a-namespace)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
memories = store.search(namespace_for_memory)
memories[-1].dict()
{'value': {'food_preference': 'I like pizza'},
 'key': '07e0caf4-1631-47b7-b15f-65515d4c1843',
 'namespace': ['1', 'memories'],
 'created_at': '2024-10-02T17:22:31.590602+00:00',
 'updated_at': '2024-10-02T17:22:31.590605+00:00'}
```

每条记忆都以具有特定属性的 Python 类 [`Item`](https://reference.langchain.com/python/langgraph.store/base/Item) 表示，可以用 `.dict` 将它转换为字典。

属性如下：

* `value`：记忆的值，本身是一个字典。

* `key`：这条记忆在命名空间中的唯一键。

* `namespace`：字符串元组，表示这条记忆所属的命名空间。

  > [!NOTE]
  >
  > 虽然类型是 `tuple[str, ...]`，转换为 JSON 时可能会序列化为列表，例如 `['1', 'memories']`。

* `created_at`：创建这条记忆的时间戳。

* `updated_at`：更新这条记忆的时间戳。

## 列出命名空间中的数据项 {#listing-items-in-a-namespace}

调用 [`store.search`](https://reference.langchain.com/python/langgraph/store) 或异步的 [`store.asearch`](https://reference.langchain.com/python/langgraph/store) 时，不传 `query` 和 `filter`，就会返回 `namespace_prefix` 下的数据项，最多返回 `limit` 条。不需要按语义排序时，可以用这个方法枚举命名空间内的所有数据项。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Return up to 100 items stored under ("alice", "memories").
items = store.search(("alice", "memories"), limit=100)
```

请注意以下三点：

* **`namespace_prefix` 按前缀匹配，而不是精确匹配。** `("alice",)` 也会返回 `("alice", "memories")`、`("alice", "preferences")` 等命名空间下的数据项。若只想获取某一层的数据，请传入完整的命名空间，或在客户端按 `item.namespace` 筛选结果。
* **超过 `limit` 的结果会被截断，不另行提示。** 请将 `limit` 设置得高于预计的最大条数，或通过 `offset` 分页。
* **默认顺序取决于存储后端。** `PostgresStore` 和 `AsyncPostgresStore` 按 `updated_at` 降序返回，最近更新的数据项排在最前。`InMemoryStore` 按插入顺序返回，最近插入的排在最后。不要依赖各实现使用相同的顺序。若顺序重要，请在客户端按 `item.updated_at` 排序。

在较大的命名空间内分页：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
page_size = 50
offset = 0
while True:
    page = store.search(("alice", "memories"), limit=page_size, offset=offset)
    if not page:
        break
    for item in page:
        pass
    offset += page_size
```

要查找存在哪些命名空间，例如遍历全部用户后分别列出其记忆，请用 [`store.list_namespaces`](https://reference.langchain.com/python/langgraph/store) 或 [`store.alist_namespaces`](https://reference.langchain.com/python/langgraph/store)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# All namespaces that start with ("alice",), truncated to two levels deep.
namespaces = store.list_namespaces(prefix=("alice",), max_depth=2)
```

## 语义搜索 {#semantic-search}

除了普通检索，存储也支持语义搜索，可以按含义查找记忆，而不只依赖精确匹配。为存储配置一个嵌入模型，即可开启该功能：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.embeddings import init_embeddings

store = InMemoryStore(
    index={
        "embed": init_embeddings("openai:text-embedding-3-small"),  # Embedding provider
        "dims": 1536,                              # Embedding dimensions
        "fields": ["food_preference", "$"]              # Fields to embed
    }
)
```

搜索时，就可以用自然语言查询找到相关记忆：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Find memories about food preferences
# (This can be done after putting memories into the store)
memories = store.search(
    namespace_for_memory,
    query="What does the user like to eat?",
    limit=3  # Return top 3 matches
)
```

要控制记忆的哪些部分会被转换成嵌入向量，可以配置 `fields` 参数，也可以在保存记忆时指定 `index` 参数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Store with specific fields to embed
store.put(
    namespace_for_memory,
    str(uuid7()),
    {
        "food_preference": "I love Italian cuisine",
        "context": "Discussing dinner plans"
    },
    index=["food_preference"]  # Only embed "food_preferences" field
)

# Store without embedding (still retrievable, but not searchable)
store.put(
    namespace_for_memory,
    str(uuid7()),
    {"system_info": "Last updated: 2024-01-01"},
    index=False
)
```

## 在 LangGraph 中使用 {#using-in-langgraph}

存储与检查点保存器配合使用：后者保存线程状态，前者则保存任意信息，供你*跨线程*访问。按以下方式同时传入检查点保存器和存储来编译图：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass
from langgraph.checkpoint.memory import InMemorySaver

@dataclass
class Context:
    user_id: str

# We need this because we want to enable threads (conversations)
checkpointer = InMemorySaver()

# ... Define the graph ...

# Compile the graph with the checkpointer and store
builder = StateGraph(MessagesState, context_schema=Context)
# ... add nodes and edges ...
graph = builder.compile(checkpointer=checkpointer, store=store)
```

调用图时，和以前一样传入 `thread_id`，并额外传入 `user_id`。该值仍用来确定这个用户的记忆命名空间。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Invoke the graph
config = {"configurable": {"thread_id": "1"}}

# First let's just say hi to the AI
for update in graph.stream(
    {"messages": [{"role": "user", "content": "hi"}]},
    config,
    stream_mode="updates",
    context=Context(user_id="1"),
):
    print(update)
```

使用 `Runtime` 对象，可以从*任意节点*访问存储和 `user_id`。只要在节点函数的参数中声明 `Runtime`，LangGraph 就会自动注入它。例如，可以用它保存记忆：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.runtime import Runtime
from dataclasses import dataclass

@dataclass
class Context:
    user_id: str

async def update_memory(state: MessagesState, runtime: Runtime[Context]):

    # Get the user id from the runtime context
    user_id = runtime.context.user_id

    # Namespace the memory
    namespace = (user_id, "memories")

    # ... Analyze conversation and create a new memory

    # Create a new memory ID
    memory_id = str(uuid7())

    # We create a new memory
    await runtime.store.aput(namespace, memory_id, {"memory": memory})

```

你也可以从任意节点访问存储，然后用 `store.search` 获取记忆。返回值是对象列表，其中的对象可转换为字典。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
memories[-1].dict()
{'value': {'food_preference': 'I like pizza'},
 'key': '07e0caf4-1631-47b7-b15f-65515d4c1843',
 'namespace': ['1', 'memories'],
 'created_at': '2024-10-02T17:22:31.590602+00:00',
 'updated_at': '2024-10-02T17:22:31.590605+00:00'}
```

读取记忆后，可以把它们用于模型调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass
from langgraph.runtime import Runtime

@dataclass
class Context:
    user_id: str

async def call_model(state: MessagesState, runtime: Runtime[Context]):
    # Get the user id from the runtime context
    user_id = runtime.context.user_id

    # Namespace the memory
    namespace = (user_id, "memories")

    # Search based on the most recent message
    memories = await runtime.store.asearch(
        namespace,
        query=state["messages"][-1].content,
        limit=3
    )
    info = "\n".join([d.value["memory"] for d in memories])

    # ... Use memories in the model call
```

即使创建新线程，只要 `user_id` 不变，仍然可以访问同一组记忆。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Invoke the graph on a new thread
config = {"configurable": {"thread_id": "2"}}

# Let's say hi again
for update in graph.stream(
    {"messages": [{"role": "user", "content": "hi, tell me about my memories"}]},
    config,
    stream_mode="updates",
    context=Context(user_id="1"),
):
    print(update)
```

无论是在 [Studio](https://docs.langchain.com/langsmith/studio.md) 等环境中本地使用 LangSmith，还是[托管使用](https://docs.langchain.com/langsmith/platform-setup.md)，基础存储默认都可用，无需在编译图时指定。不过，要开启语义搜索，**仍然需要**在 `langgraph.json` 中配置索引设置。例如：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    ...
    "store": {
        "index": {
            "embed": "openai:text-embeddings-3-small",
            "dims": 1536,
            "fields": ["$"]
        }
    }
}
```

更多详情和配置选项见[部署指南](https://docs.langchain.com/langsmith/semantic-search.md)。

## 构建自定义存储 {#build-a-custom-store}

如需使用内置实现之外的存储后端，请继承 [BaseStore](https://reference.langchain.com/python/langchain-core/stores/BaseStore)，并实现必需的方法。内置的 [InMemoryStore](https://reference.langchain.com/python/langchain-core/stores/InMemoryStore) 是最简单的参考实现。

### 基本接口约定 {#base-contract}

五个异步方法都是必需的。对应的同步方法（`put`、`get`、`delete`、`search`、`list_namespaces`）是可选的，但建议实现，以兼容同步图执行。

| 方法 | 说明 |
| - | - |
| `aput(namespace, key, value, index=None)` | 保存或覆盖单个数据项。 |
| `aget(namespace, key)` | 按键检索单个数据项。如果不存在，返回 `None`。 |
| `adelete(namespace, key)` | 删除单个数据项。 |
| `asearch(namespace_prefix, *, query=None, filter=None, limit=10, offset=0)` | 搜索某个命名空间前缀下的数据项，也可按语义查询。 |
| `alist_namespaces(*, prefix=None, suffix=None, max_depth=None, limit=100, offset=0)` | 列出与前缀或后缀模式匹配的命名空间。 |

实现之前，先查阅准确的方法签名：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import inspect
from langgraph.store.base import BaseStore
print(inspect.getsource(BaseStore))
```

### 命名空间设计 {#namespace-design}

命名空间是字符串元组，例如 `("user_id", "memories")`。存储实现必须支持：

* **前缀匹配**：`asearch(("alice",))` 会返回 `("alice",)`、`("alice", "memories")` 及其他下级命名空间中的数据项。
* **精确键查找**：`aget(("alice", "memories"), "some-key")` 的时间复杂度必须为 O(1)，或接近 O(1)。

对于 SQL 后端，常见的表结构如下：

```sql theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
CREATE TABLE store_items (
    namespace   TEXT[] NOT NULL,
    key         TEXT NOT NULL,
    value       JSONB NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT now(),
    updated_at  TIMESTAMPTZ DEFAULT now(),
    PRIMARY KEY (namespace, key)
);

CREATE INDEX ON store_items USING gin(namespace);
```

### 序列化 {#serialization}

存储的值是普通 Python 字典，不需要专门的序列化器。可以用 `json.dumps` 与 `json.loads` 序列化和反序列化，也可以直接使用 JSONB 列。不要存储无法序列化为 JSON 的原始 Python 对象。

### 支持语义搜索 {#semantic-search-support}

如果后端支持向量搜索，请实现 `asearch` 的 `query` 参数：

* 接受 `query: str | None` 参数。
* 当 `query` 不是 `None` 时，将它转换为嵌入向量，并用余弦相似度对结果排序。
* 传入 `query` 时，结果中的每个 `Item` 都应包含 `score` 字段。

如果后端不支持向量搜索，传入 `query` 时应抛出 `NotImplementedError`。

### 测试 {#testing}

目前没有用于自定义存储的一致性测试套件。可以用 [InMemoryStore](https://reference.langchain.com/python/langchain-core/stores/InMemoryStore) 作为参考来做对照测试：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest
from langgraph.store.memory import InMemoryStore
from your_module import YourStore

@pytest.fixture
async def store():
    async with YourStore.create() as s:
        yield s

@pytest.fixture
def reference():
    return InMemoryStore()

async def test_put_and_get(store, reference):
    ns = ("test", "ns")
    for s in [store, reference]:
        await s.aput(ns, "k1", {"val": 1})
        item = await s.aget(ns, "k1")
        assert item is not None
        assert item.value == {"val": 1}

async def test_delete(store, reference):
    ns = ("test", "ns")
    for s in [store, reference]:
        await s.aput(ns, "k1", {"val": 1})
        await s.adelete(ns, "k1")
        assert await s.aget(ns, "k1") is None

async def test_search_prefix(store, reference):
    for s in [store, reference]:
        await s.aput(("user", "memories"), "m1", {"text": "likes pizza"})
        results = await s.asearch(("user",))
        assert any(r.key == "m1" for r in results)
```

### 后续步骤 {#next-steps}

* [为 Agent Server 添加自定义存储](https://docs.langchain.com/langsmith/custom-store.md)：部署你的存储实现。
* [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)：在线程范围内持久化状态。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/stores.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
