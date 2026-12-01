---
title: "Sandbox"
titleZh: "沙箱界面"
source: "https://docs.langchain.com/oss/python/deepagents/frontend/sandbox"
descriptionZh: "为使用沙箱环境的编码智能体构建类似 IDE 的界面。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 沙箱界面

> 为使用沙箱环境的编码智能体构建类似 IDE 的界面。

编码智能体需要的不只是聊天窗口，还需要文件浏览器、
代码查看器和差异面板，才能提供类似 IDE 的体验。此模式将深度
智能体连接到[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)，
让它在隔离环境中读写文件和执行代码。然后通过自定义 API 服务器公开沙箱
文件系统，使前端在智能体工作时
实时显示文件。

本页介绍**三栏界面**（文件树、代码查看器和聊天）以及
供界面访问沙箱文件系统的**自定义 API 路由**。关于沙箱的
提供商、生命周期作用域、初始文件、密钥、部署和生产环境
`useStream` 配置，请参阅[投入生产](https://docs.langchain.com/oss/python/deepagents/going-to-production)。

## 架构 {#architecture}

这套配置包含三部分：

1. **使用沙箱后端的深度智能体：** 智能体自动从沙箱获得文件系统工具
   （`read_file`、`write_file`、`edit_file`、`delete`、`execute`），
   无需单独添加。

2. **自定义 API 服务器：** 通过 `langgraph.json` 的 `http.app`
   字段公开 FastAPI 应用，为前端提供浏览文件的端点。

3. **三栏前端：** 提供文件树、代码和差异查看器，以及聊天面板，
   会随着智能体的改动实时同步文件。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{
  init: {
    "fontFamily": "monospace",
    "flowchart": {
      "curve": "curve"
    }
  }
}%%
graph LR
  UI["IDE Frontend"]
  API["API Server"]
  AGENT["createDeepAgent()"]
  SANDBOX["Sandbox"]

  UI --"useStream()"--> AGENT
  UI --"/sandbox/:threadId/*"--> API
  AGENT --"read/write/execute"--> SANDBOX
  API --"ls / read"--> SANDBOX

  classDef blueHighlight fill:#E5F4FF,stroke:#006DDD,color:#030710;
  classDef greenHighlight fill:#F6FFDB,stroke:#6E8900,color:#2E3900;
  classDef purpleHighlight fill:#EBD0F0,stroke:#885270,color:#441E33;
  classDef orangeHighlight fill:#FDF3FF,stroke:#7E65AE,color:#504B5F;
  class UI blueHighlight;
  class AGENT greenHighlight;
  class SANDBOX purpleHighlight;
  class API orangeHighlight;
```

## 沙箱生命周期 {#sandbox-lifecycle}

接入前端之前，决定沙箱保留多久，以及谁可以共享。
[沙箱生命周期](https://docs.langchain.com/oss/python/deepagents/going-to-production#lifecycle)介绍了线程级
与助手级沙箱、异步[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)
的配置、TTL 行为和 SDK 调用示例。

本指南默认使用**线程级沙箱**。前端和
自定义 API 服务器都使用 LangGraph 的
[线程](https://docs.langchain.com/langsmith/use-threads.md) ID 查找沙箱。这样可以隔离各段对话；
[持久化线程 ID](#thread-creation) 后，重新加载页面也能连回同一环境。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant FE as Frontend
    participant LG as LangGraph API
    participant HTTP as API Server
    participant SB as Sandbox

    Note over FE: Page loads
    FE->>LG: POST /threads
    LG-->>FE: threadId

    FE->>HTTP: GET /sandbox/:threadId/tree
    HTTP->>LG: threads.get(threadId) → metadata.sandbox_id
    alt No sandbox yet
        HTTP->>SB: LangSmithSandbox.create()
        HTTP->>LG: threads.update(threadId, metadata.sandbox_id)
    else Existing sandbox
        HTTP->>SB: connect(sandbox_id)
    end
    HTTP-->>FE: file tree

    Note over FE: User sends message
    FE->>LG: POST /threads/:threadId/runs/stream
    LG->>LG: backend reads thread_id from config
    LG->>SB: connect to same sandbox
```

对于[多租户](https://docs.langchain.com/oss/python/deepagents/going-to-production#multi-tenancy)应用，
应改在后端工厂函数中以用户或助手为作用域隔离沙箱。
对于不使用 LangGraph 线程的演示，可在 API URL 中传入客户端生成的会话 ID。
该会话 ID 不跨浏览器会话保留。

## 连接智能体和 API 服务器 {#connect-the-agent-and-api-server}

为深度智能体配置[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)，
具体方法见[执行环境](https://docs.langchain.com/oss/python/deepagents/going-to-production#execution-environment)。
智能体会自动获得文件系统工具及 `execute` 工具，
无需额外配置工具。

在生产环境的基础配置之外，这个界面还需要
一个在智能体图之外运行的**自定义 API 服务器**。对于同一线程，
智能体后端与文件浏览路由必须查找到**同一个沙箱**。
请将沙箱 ID 保存在线程元数据中，
并让两者共用一个查询函数。

### 从线程元数据查找沙箱 {#resolve-the-sandbox-from-thread-metadata}

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="google_genai:gemini-4-hydrogen",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="openai:gpt-6.1-sol",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="anthropic:claude-sonnet-5",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="openrouter:z-ai/glm-5.2",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="fireworks:accounts/fireworks/models/glm-5p2",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="baseten:zai-org/GLM-5.2",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langgraph.config import get_config


def get_or_create_sandbox_for_thread(thread_id: str) -> LangSmithSandbox:
    if not thread_id:
        raise ValueError("thread_id is required")
    # Look up sandbox_id from thread metadata, create if missing, and seed files.
    raise NotImplementedError(
        "Implement sandbox lookup and creation for your deployment environment."
    )


def get_thread_id_from_config() -> str:
    configurable = get_config().get("configurable", {})
    thread_id = configurable.get("thread_id")
    if not thread_id:
        raise ValueError("No thread_id, agent must run on a thread")
    return thread_id


def agent():
    return create_deep_agent(
        model="ollama:north-mini-code-1.0",
        backend=lambda _runtime: get_or_create_sandbox_for_thread(
            get_thread_id_from_config()
        ),
    )
```

> [!NOTE]
>
> 与[投入生产](https://docs.langchain.com/oss/python/deepagents/going-to-production#lifecycle)的示例类似，
> 智能体是每次运行都会调用的异步图工厂函数。将沙箱 ID 保存到
> 线程元数据中，以便自定义 `http.app` 路由能调用同一个
> `getOrCreateSandboxForThread` 辅助函数。如果 LangGraph SDK 是唯一入口，
> “投入生产”中的示例改用提供商标签查询。

### 写入初始项目文件 {#seed-project-files}

智能体运行前，用 `uploadFiles` /
`upload_files` 上传初始文件。[文件传输](https://docs.langchain.com/oss/python/deepagents/going-to-production#file-transfers)
介绍了写入初始文件的模式、提供商示例，以及如何将
[记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)或[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)同步到
沙箱中。对于 LangSmith 沙箱，创建容器时通过 `templateName` 指定
[沙箱快照](https://docs.langchain.com/langsmith/sandbox-snapshots.md)。

> [!TIP]
>
> 运行 `sandbox.execute("cd /app && npm install")` 之前先上传
> `package.json`，以便在智能体的首轮运行开始前安装好依赖。

## 添加文件浏览 API {#adding-the-file-browsing-api}

智能体能读写文件，但前端也需要直接浏览
沙箱文件系统。添加自定义 [FastAPI](https://fastapi.tiangolo.com) API 服务器，
并通过 `langgraph.json` 中的 `http.app` 字段公开它。

### 创建 API 服务器 {#create-the-api-server}

沙箱 API 端点以线程 ID 作为 URL 路径参数。
这样，前端总能访问当前对话对应的沙箱，
并与智能体后端使用同一个 `get_or_create_sandbox_for_thread`
函数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# src/api/server.py
from fastapi import FastAPI, Query, Path
from utils import get_or_create_sandbox_for_thread

app = FastAPI()

@app.get("/sandbox/{thread_id}/tree")
async def list_tree(
    thread_id: str = Path(...),
    filePath: str = Query("/app"),
):
    sandbox = await get_or_create_sandbox_for_thread(thread_id)
    result = await sandbox.aexecute(
        f"find {filePath} -printf '%y\\t%s\\t%p\\n' 2>/dev/null | sort"
    )
    entries = []
    for line in result.output.strip().split("\n"):
        if not line:
            continue
        type_char, size_str, full_path = line.split("\t")
        entries.append({
            "name": full_path.split("/")[-1],
            "type": "directory" if type_char == "d" else "file",
            "path": full_path,
            "size": int(size_str),
        })
    return {"path": filePath, "entries": entries, "sandboxId": sandbox.id}

@app.get("/sandbox/{thread_id}/file")
async def read_file(
    thread_id: str = Path(...),
    filePath: str = Query(...),
):
    sandbox = await get_or_create_sandbox_for_thread(thread_id)
    results = await sandbox.adownload_files([filePath])
    return {"path": filePath, "content": results[0].content.decode()}
```

> [!NOTE]
>
> 智能体后端和 API 服务器都调用同一个
> `get_or_create_sandbox_for_thread` 函数，因此
>
> 对于同一线程，它们总是查找到同一个沙箱。以线程元数据中的
> 沙箱 ID 为唯一依据，不需要内存缓存。

### 配置 `langgraph.json` {#configure-langgraphjson}

同时注册智能体图和 API 服务器。`http.app` 字段告诉
Agent Server 在提供默认路由的同时，也提供自定义路由。
参阅[应用结构](https://docs.langchain.com/oss/python/langgraph/application-structure.md)和
[LangSmith Agent Server](https://docs.langchain.com/oss/python/deepagents/going-to-production#langsmith-deployments)，
查看完整的 `langgraph.json` 选项。

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "graphs": {
    "deep_agent_ide": "./src/agents/my_agent.py:agent"
  },
  "env": ".env",
  "http": {
    "app": "./src/api/server.py:app"
  }
}
```

自定义路由与 LangGraph API 位于同一主机。用
`langgraph dev` 本地开发时，地址是 `http://localhost:2024`。

> [!NOTE]
>
> `http.app` 中定义的自定义路由优先于 LangGraph 默认路由。
> 需要时可以覆盖内置端点，但留意不要意外覆盖
> `/threads` 或 `/runs` 等路由。

## 构建前端 {#building-the-frontend}

前端有三栏：文件树侧栏、代码和差异查看器，以及
聊天面板。用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 实现智能体对话，用自定义 API
端点实现文件浏览。

部署到生产环境时，将 `apiUrl` 指向
[Agent Server 的 URL](https://docs.langchain.com/langsmith/deployment.md)，
并在每次运行时传入固定的 `thread_id`。
这些设置见[前端配置](https://docs.langchain.com/oss/python/deepagents/going-to-production#frontend)，
位于[投入生产](https://docs.langchain.com/oss/python/deepagents/going-to-production)指南中；
在[调用智能体](https://docs.langchain.com/oss/python/deepagents/going-to-production#invoking-the-agent)时传入
`thread_id` 和运行时 `context`。

### 创建线程 {#thread-creation}

页面加载时创建 LangGraph 线程，并将线程 ID 保存到
`sessionStorage`，使页面重新加载后能连回同一个沙箱：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const THREAD_KEY = "sandbox-thread-id";

function IDEPreview() {
  const [threadId, setThreadId] = useState<string | null>(
    () => sessionStorage.getItem(THREAD_KEY),
  );

  const updateThreadId = useCallback((id: string | null) => {
    setThreadId(id);
    if (id) sessionStorage.setItem(THREAD_KEY, id);
    else sessionStorage.removeItem(THREAD_KEY);
  }, []);

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_ide",
    threadId,
    onThreadId: updateThreadId,
  });

  // Create thread on first mount
  useEffect(() => {
    if (threadId) return;
    stream.client.threads.create().then((t) => updateThreadId(t.thread_id));
  }, [stream.client, threadId, updateThreadId]);

  // Pass threadId to sandbox file hooks
  const { tree, files } = useSandboxFiles(threadId);
  // ...
}
```

“新建线程”按钮会清除保存的 ID，
因此下次挂载组件时会创建新的线程和沙箱：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function handleNewThread() {
  updateThreadId(null);
}
```

### 管理文件状态 {#file-state-management}

跟踪沙箱文件系统的两份快照：原始状态（智能体
运行前）和当前状态（实时更新）。线程 ID
包含在 API URL 中，确保请求发往正确的沙箱：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const AGENT_URL = "http://localhost:2024";

async function fetchTree(threadId: string): Promise<FileEntry[]> {
  const res = await fetch(
    `${AGENT_URL}/sandbox/${encodeURIComponent(threadId)}/tree?filePath=/app`,
  );
  const data = await res.json();
  return data.entries.filter((e: FileEntry) => !e.path.includes("node_modules"));
}

async function fetchFile(threadId: string, path: string): Promise<string | null> {
  const res = await fetch(
    `${AGENT_URL}/sandbox/${encodeURIComponent(threadId)}/file?filePath=${encodeURIComponent(path)}`,
  );
  const data = await res.json();
  return data.content ?? null;
}
```

### 实时同步文件 {#real-time-file-sync}

类似 IDE 的体验，关键在于**智能体工作时**就更新文件，
不必等它执行完。请监视消息流中的 `ToolMessage` 实例，
重点关注会修改文件的工具。`write_file` 或 `edit_file` 调用
完成时，刷新相应文件。若 `execute` 完成，则刷新
所有文件，因为 Shell 命令可能修改任意文件：

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { ToolMessage, AIMessage } from "langchain";

const FILE_MUTATING_TOOLS = new Set(["write_file", "edit_file", "execute"]);

export function IDEPreview() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_ide",
  });

  const processedIds = useRef(new Set<string>());

  useEffect(() => {
    // Build a map of file-mutating tool calls from AI messages
    const toolCallMap = new Map();
    for (const msg of stream.messages) {
      if (!AIMessage.isInstance(msg)) continue;
      for (const tc of msg.tool_calls ?? []) {
        if (tc.id && FILE_MUTATING_TOOLS.has(tc.name)) {
          toolCallMap.set(tc.id, { name: tc.name, args: tc.args });
        }
      }
    }

    // When a ToolMessage appears for a file-mutating tool, refresh
    for (const msg of stream.messages) {
      if (!ToolMessage.isInstance(msg)) continue;
      const id = msg.id ?? msg.tool_call_id;
      if (!id || processedIds.current.has(id)) continue;

      const call = toolCallMap.get(msg.tool_call_id);
      if (!call) continue;
      processedIds.current.add(id);

      if (call.name === "write_file" || call.name === "edit_file") {
        refreshSingleFile(call.args.path ?? call.args.file_path);
      } else if (call.name === "execute") {
        refreshTreeAndFiles();
      }
    }
  }, [stream.messages]);
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { ToolMessage, AIMessage } from "langchain";
import { watch } from "vue";

const FILE_MUTATING_TOOLS = new Set(["write_file", "edit_file", "execute"]);
const processedIds = new Set<string>();

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "deep_agent_ide",
});

watch(
  () => stream.messages.value,
  (messages) => {
    const toolCallMap = new Map();
    for (const msg of messages) {
      if (AIMessage.isInstance(msg)) {
        for (const tc of msg.tool_calls ?? []) {
          if (tc.id && FILE_MUTATING_TOOLS.has(tc.name)) {
            toolCallMap.set(tc.id, { name: tc.name, args: tc.args });
          }
        }
      }
    }

    for (const msg of messages) {
      if (!ToolMessage.isInstance(msg)) continue;
      const id = msg.id ?? msg.tool_call_id;
      if (!id || processedIds.has(id)) continue;

      const call = toolCallMap.get(msg.tool_call_id);
      if (!call) continue;
      processedIds.add(id);

      if (call.name === "write_file" || call.name === "edit_file") {
        refreshSingleFile(call.args.path ?? call.args.file_path);
      } else if (call.name === "execute") {
        refreshTreeAndFiles();
      }
    }
  },
  { deep: true },
);
</script>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";
  import { ToolMessage, AIMessage } from "langchain";

  const FILE_MUTATING_TOOLS = new Set(["write_file", "edit_file", "execute"]);
  const processedIds = new Set<string>();

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_ide",
  });

  $effect(() => {
    const msgs = stream.messages;
    const toolCallMap = new Map();
    for (const msg of msgs) {
      if (AIMessage.isInstance(msg)) {
        for (const tc of msg.tool_calls ?? []) {
          if (tc.id && FILE_MUTATING_TOOLS.has(tc.name)) {
            toolCallMap.set(tc.id, { name: tc.name, args: tc.args });
          }
        }
      }
    }

    for (const msg of msgs) {
      if (!ToolMessage.isInstance(msg)) continue;
      const id = msg.id ?? msg.tool_call_id;
      if (!id || processedIds.has(id)) continue;

      const call = toolCallMap.get(msg.tool_call_id);
      if (!call) continue;
      processedIds.add(id);

      if (call.name === "write_file" || call.name === "edit_file") {
        refreshSingleFile(call.args.path ?? call.args.file_path);
      } else if (call.name === "execute") {
        refreshTreeAndFiles();
      }
    }
  });
</script>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, effect } from "@angular/core";
import { injectStream } from "@langchain/angular";
import { ToolMessage, AIMessage } from "langchain";

const FILE_MUTATING_TOOLS = new Set(["write_file", "edit_file", "execute"]);

@Component({
  selector: "app-ide-preview",
  template: `<!-- ... -->`,
})
export class IdePreviewComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_ide",
  });

  private processedIds = new Set<string>();

  constructor() {
    effect(() => {
      const messages = this.stream.messages();
      const toolCallMap = new Map();
      for (const msg of messages) {
        if (AIMessage.isInstance(msg)) {
          for (const tc of (msg as AIMessage).tool_calls ?? []) {
            if (tc.id && FILE_MUTATING_TOOLS.has(tc.name)) {
              toolCallMap.set(tc.id, { name: tc.name, args: tc.args });
            }
          }
        }
      }

      for (const msg of messages) {
        if (!ToolMessage.isInstance(msg)) continue;
        const id = (msg as ToolMessage).id ?? (msg as ToolMessage).tool_call_id;
        if (!id || this.processedIds.has(id)) continue;

        const call = toolCallMap.get((msg as ToolMessage).tool_call_id);
        if (!call) continue;
        this.processedIds.add(id);

        if (call.name === "write_file" || call.name === "edit_file") {
          this.refreshSingleFile(call.args.path ?? call.args.file_path);
        } else if (call.name === "execute") {
          this.refreshTreeAndFiles();
        }
      }
    });
  }
}
```

### 检测更改的文件 {#detecting-changed-files}

智能体每次运行前，先保存当前文件内容的快照。刷新文件后，
与快照比较，识别哪些文件发生了变化：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function detectChanges(
  current: FileSnapshot,
  original: FileSnapshot,
): Set<string> {
  const changed = new Set<string>();
  for (const [path, content] of Object.entries(current)) {
    if (original[path] !== content) changed.add(path);
  }
  for (const path of Object.keys(original)) {
    if (!(path in current)) changed.add(path);
  }
  return changed;
}
```

用户选择一个发生改动的文件时，默认显示差异视图，
让他直接看到智能体做了哪些修改。

### 显示差异 {#displaying-diffs}

使用适合所用框架的差异库，渲染统一格式的差异：

| 框架 | 库 | 组件 |
| - | - | - |
| React | [`@pierre/diffs`](https://diffs.com) | `<FileDiff>` 搭配 `parseDiffFromFile` |
| Vue | [`@git-diff-view/vue`](https://github.com/MrWangJustToDo/git-diff-view) | `<DiffView>` 搭配 `@git-diff-view/file` 的 `generateDiffFile` |
| Svelte | [`@git-diff-view/svelte`](https://github.com/MrWangJustToDo/git-diff-view) | `<DiffView>` 搭配 `@git-diff-view/file` 的 `generateDiffFile` |
| Angular | [`ngx-diff`](https://github.com/rars/ngx-diff) | `<ngx-unified-diff>` 搭配 `[before]` 与 `[after]` |

使用 `@pierre/diffs` 的 React 示例：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { FileDiff } from "@pierre/diffs/react";
import { parseDiffFromFile } from "@pierre/diffs";

function DiffPanel({ original, current, fileName }) {
  const diff = parseDiffFromFile(
    { name: fileName, contents: original },
    { name: fileName, contents: current },
  );

  return (
    <FileDiff
      fileDiff={diff}
      options={{ theme: "github-dark", diffStyle: "unified", diffIndicators: "bars" }}
    />
  );
}
```

### 改动文件汇总 {#changed-files-summary}

汇总所有改动过的文件，并显示各文件新增和删除的行数。
这样用户就能快速掌握智能体的改动，类似于 `git
status`：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function ChangedFilesSummary({ changedFiles, files, originalFiles, onSelect }) {
  const stats = [...changedFiles].map((path) => {
    const oldLines = (originalFiles[path] ?? "").split("\n");
    const newLines = (files[path] ?? "").split("\n");
    // Compute additions/deletions by comparing lines
    return { path, additions, deletions };
  });

  return (
    <div>
      <h3>{stats.length} Files Changed</h3>
      {stats.map((file) => (
        <button key={file.path} onClick={() => onSelect(file.path)}>
          {file.path}
          <span className="text-green-400">+{file.additions}</span>
          <span className="text-red-400">-{file.deletions}</span>
        </button>
      ))}
    </div>
  );
}
```

## 使用场景 {#use-cases}

以下场景适合使用沙箱：

* **编码智能体**：创建、修改和运行代码时，
  需要聊天之外的可视化界面。
* **代码审查工作流**：智能体建议修改，
  用户先审查差异，再决定是否接受。
* **教程或学习应用**：AI 助手帮助用户逐步搭建项目，
  并在上下文中展示每一步改动。
* **原型开发工具**：用户用自然语言描述功能，
  实时查看智能体如何实现。

## 最佳实践 {#best-practices}

前端：

* **将 `threadId` 持久化到 `sessionStorage`。** 重新加载页面后，连回
  同一个线程和沙箱，而不是创建新的环境。

* **每次相关工具调用完成后同步文件。** 不必等整次运行结束。监视 `write_file`、`edit_file`、`delete` 和 `execute`
  的工具消息，收到后立即刷新。

* **改动过的文件默认显示差异。** 用户点击一个经过智能体修改的文件时，
  应先展示用户最想了解的改动。

* **简洁展示只读操作的工具结果。** 不要在聊天中放入
  `read_file` 的完整输出，可用类似以下的一行概括：
  `Read router.js L1-42`。将完整输出留给会修改内容的工具。

* **在文件树中排除 `node_modules`。** 依赖项可能包含数千个文件，
  获取文件树时应将它们过滤掉。

后端与沙箱：

* **为生产应用使用线程级沙箱。** 参阅
  [沙箱生命周期](https://docs.langchain.com/oss/python/deepagents/going-to-production#lifecycle)。
* **共用沙箱查找逻辑。** 智能体后端和 API 服务器
  根据线程元数据查找同一个环境，无需内存缓存。
* **用真实项目初始化沙箱。** 参阅
  [文件传输](https://docs.langchain.com/oss/python/deepagents/going-to-production#file-transfers)。
* **不要将密钥放进沙箱。** 使用
  [沙箱认证代理](https://docs.langchain.com/oss/python/deepagents/going-to-production#managing-secrets)
  管理 API 密钥，而不是使用环境变量或上传文件。
* **上线前配置防护措施。** 配置
  [限流](https://docs.langchain.com/oss/python/deepagents/fault-tolerance.md#rate-limiting)、
  [错误处理](https://docs.langchain.com/oss/python/deepagents/fault-tolerance.md#error-handling)和
  [数据隐私](https://docs.langchain.com/oss/python/deepagents/going-to-production#data-privacy)中间件，
  套用到自主运行的编码智能体。

## 相关文档 {#related}

<Card title="投入生产" href="https://docs.langchain.com/oss/python/deepagents/going-to-production" icon="external-link" rich>
部署智能体，配置持久沙箱、身份验证、防护措施和生产环境的 `useStream`。
</Card>

<Card title="沙箱" href="https://docs.langchain.com/oss/python/deepagents/sandboxes.md" icon="external-link" rich>
沙箱提供商、安全模型与文件传输 API。
</Card>

<Card title="前端概览" href="https://docs.langchain.com/oss/python/deepagents/frontend/overview.md" icon="external-link" rich>
其他深度智能体界面模式，包括子智能体流式传输、待办列表和自定义状态。
</Card>

<Card title="应用结构" href="https://docs.langchain.com/oss/python/langgraph/application-structure.md" icon="external-link" rich>
完整的 `langgraph.json` 参考文档，包括自定义 `http.app` 路由。
</Card>

## 相关 LangChain 指南 {#related-langchain-guides}

沙箱 IDE 建立在 LangChain 的核心前端模式上。以下指南介绍
本页同样使用的 `useStream` 基础功能：

<Card title="工具调用" href="https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md" icon="external-link" rich>
用专门设计的界面卡片渲染文件操作和执行工具的调用，并提供类型安全的结果。
</Card>

<Card title="无界面工具" href="https://docs.langchain.com/oss/python/langchain/frontend/headless-tools.md" icon="external-link" rich>
在客户端调用浏览器与设备 API，适合在 IDE 面板嵌入实时预览或终端输出。
</Card>

<Card title="开放式生成式界面" href="https://docs.langchain.com/oss/python/langchain/frontend/open-ended-generative-ui.md" icon="external-link" rich>
渲染沙箱中应用的预览以及由 MCP 生成的界面，适用于自由度较高的生成式界面。
</Card>

<Card title="接入和重新接入流" href="https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin.md" icon="external-link" rich>
重新加载页面后连回仍在运行的编码会话，不丢失沙箱状态。
</Card>

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/frontend/sandbox.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
