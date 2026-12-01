---
title: "NVIDIA"
titleZh: "NVIDIA 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/nvidia"
status: "translated"
descriptionZh: "与 NVIDIA 集成使用 LangChain Python。"
---

# NVIDIA 集成

LangChain 与 NVIDIA 在智能体技术栈的各个层面展开了合作：

1. [组件](#components)
2. [使用 OpenShell 在沙箱中运行智能体](#sandboxed-agents-with-openshell)
3. [LangGraph 加速能力](#accelerate-langgraph-with-nvidia)
4. [NeMo Agent Toolkit 优化](#nemo-agent-toolkit-optimizations-with-langsmith-telemetry)
5. [智能体后训练工作流](#post-training-agent-workflows)
6. [使用 NeMo Switchyard 路由模型](#model-routing-with-nemo-switchyard)
7. [全栈蓝图](#full-stack-blueprints)

## 组件 {#components}

`langchain-nvidia-ai-endpoints` 包为对话、嵌入、重排和检索提供 NVIDIA AI 驱动的 LangChain 集成，包括 NVIDIA 为智能体 AI 打造的开放模型系列 [Nemotron](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/)，以及 [NVIDIA API 目录](https://build.nvidia.com/)中的数百种社区模型。

模型运行在 NVIDIA NIM 微服务中。这些容器镜像提供标准的 OpenAI 兼容 API，并借助 TensorRT-LLM 优化 NVIDIA 硬件上的吞吐量。可通过托管 API 目录访问模型，也可在本地基础设施上自行托管。


| Component | Class | 说明 |
| :--- | :--- | :--- |
| 对话 | [`ChatNVIDIA`](#chat-chatnvidia) | 与任何 NVIDIA 托管的模型或本地 NIM 对话补全 |
| 对话（Dynamo） | [`ChatNVIDIADynamo`](#chat-chatnvidiadynamo) | `ChatNVIDIA` 带有用于 Dynamo 部署的 KV 缓存路由提示 |
| 嵌入 | [`NVIDIAEmbeddings`](#embeddings-nvidiaembeddings) | 用于语义搜索的密集向量嵌入和RAG |
| 重排 | [`NVIDIARerank`](#reranking-nvidiarerank) | 按查询相关性重新排序的文件 |
| 检索 | [`NVIDIARAGRetriever`](#retrieval-nvidiaragretriever) | NVIDIARAG 蓝图服务器检索 |


### 对话：ChatNVIDIA {#chat-chatnvidia}

`ChatNVIDIA` 为 NVIDIA 托管模型和本地 NIM 部署提供对话补全，支持工具调用、结构化输出、图像输入和流式传输。

#### 安装 {#install}

```bash
pip install -qU langchain-nvidia-ai-endpoints
```

#### 访问 NVIDIA API 目录 {#access-the-nvidia-api-catalog}

1. 在 [NVIDIA API 目录](https://build.nvidia.com/)中免费创建账户并登录。
2. 点击个人资料图标，再选择 **API Keys** > **Generate API Key**。
3. 复制密钥，并将其保存为 `NVIDIA_API_KEY`。

```python
import getpass
import os

if os.environ.get("NVIDIA_API_KEY", "").startswith("nvapi-"):
    print("Valid NVIDIA_API_KEY already in environment. Delete to reset")
else:
    nvapi_key = getpass.getpass("NVAPI Key (starts with nvapi-): ")
    assert nvapi_key.startswith(
        "nvapi-"
    ), f"{nvapi_key[:5]}... is not a valid key"
    os.environ["NVIDIA_API_KEY"] = nvapi_key
```

#### Nemotron：面向智能体 AI 的精选模型 {#nemotron-featured-models-for-agentic-ai}

[Nemotron](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/)是 NVIDIA 为智能体 AI 设计的开放模型系列。模型采用 Mamba 与 Transformer 混合的专家混合架构，具备领先的基准表现、高吞吐量和最多 100 万令牌的上下文窗口。Nemotron 的模型权重、训练数据和实现方案均按 NVIDIA Open Model License 公开发布。


```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA

# Nemotron 3 Ultra - frontier reasoning and agentic workflows
llm = ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b")
result = llm.invoke("Plan a three-step research workflow for competitive analysis.")
print(result.content)
```

完整文档见 [`ChatNVIDIA` 集成页面](/oss/integrations/chat/nvidia_ai_endpoints)，其中包括工具调用、多模态输入及 Nemotron 专用示例。

Nemotron 3.5 Super VL 的用法见 [`ChatNVIDIA` Super VL 示例](/oss/integrations/chat/nvidia_ai_endpoints#use-nemotron-3-5-super-vl)。


### 对话：ChatNVIDIADynamo {#chat-chatnvidiadynamo}

在 [NVIDIA Dynamo](https://developer.nvidia.com/dynamo) 部署中，`ChatNVIDIADynamo` 可直接替代 `ChatNVIDIA`。它自动把 KV 缓存路由提示加入每个请求，供 Dynamo 调度器优化内存分配、负载路由和请求优先级。

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIADynamo

llm = ChatNVIDIADynamo(
    base_url="http://localhost:8099/v1",
    model="nvidia/nemotron-3-ultra-550b-a55b",
    osl=512,             # expected output sequence length (tokens)
    iat=250,             # expected inter-arrival time (ms)
    latency_sensitivity=1.0,
    priority=1,
)
result = llm.invoke("Summarize KV cache routing in one sentence.")
print(result.content)
```

完整的 `ChatNVIDIADynamo` 参考请见 [`ChatNVIDIA` 集成页面](/oss/integrations/chat/nvidia_ai_endpoints#use-with-nvidia-dynamo)，其中包括按调用覆盖设置和流式传输。


### 嵌入：NVIDIAEmbeddings {#embeddings-nvidiaembeddings}

`NVIDIAEmbeddings` 生成稠密向量嵌入，可用于语义搜索和 RAG 流程。

```python
from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings

embedder = NVIDIAEmbeddings(model="NV-Embed-QA")
embedder.embed_query("What's the temperature today?")
```

完整文档请参阅 [`NVIDIAEmbeddings` 集成页面](/oss/integrations/embeddings/nvidia_ai_endpoints)。


### 重排：NVIDIARerank {#reranking-nvidiarerank}

`NVIDIARerank` 使用 NeMo Retriever 重排 NIM，根据文档与查询的相关性重新排序。

```python
from langchain_core.documents import Document
from langchain_nvidia_ai_endpoints import NVIDIARerank

ranker = NVIDIARerank(model="nvidia/llama-3.2-nv-rerankqa-1b-v1")
docs = ranker.compress_documents(
    query="What is GPU memory bandwidth?",
    documents=[Document(page_content=p) for p in passages],
)
```


### 检索：NVIDIARAGRetriever {#retrieval-nvidiaragretriever}

`NVIDIARAGRetriever` 将 LangChain 连接到正在运行的 [NVIDIA RAG Blueprint](https://docs.nvidia.com/rag/latest/index.html) 服务器，并通过 `/v1/search` 端点检索相关文档，支持重排、查询改写和元数据筛选。

```python
from langchain_nvidia_ai_endpoints import NVIDIARAGRetriever

retriever = NVIDIARAGRetriever(base_url="http://localhost:8081", k=4)
docs = retriever.invoke("What is NVIDIA NIM?")
```

完整文档请参阅 [`NVIDIARAGRetriever` 集成页面](/oss/integrations/retrievers/nvidia)。


### 使用 NVIDIA NIM 微服务自行托管 {#self-host-with-nvidia-nim-microservices}

准备部署 AI 应用时，可以用 NVIDIA NIM 自行托管模型。详细信息见 [NVIDIA NIM 微服务](https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/)。

```python
from langchain_nvidia_ai_endpoints import ChatNVIDIA, NVIDIAEmbeddings, NVIDIARerank

# connect to a chat NIM running at localhost:8000, specifying a model
llm = ChatNVIDIA(base_url="http://localhost:8000/v1", model="nvidia/nemotron-3-ultra-550b-a55b")

# connect to an embedding NIM running at localhost:8080
embedder = NVIDIAEmbeddings(base_url="http://localhost:8080/v1")

# connect to a reranking NIM running at localhost:2016
ranker = NVIDIARerank(base_url="http://localhost:2016/v1")
```


## 使用 OpenShell 在沙箱中运行智能体 {#sandboxed-agents-with-openshell}

[OpenShell](https://github.com/NVIDIA/OpenShell) 为 LangChain 智能体提供受策略约束的 Linux 沙箱，涵盖代码执行、文件访问、进程权限和网络出站流量。深度智能体需要检查数据、编写代码、执行命令或用工具操作本地资源时，可以利用此沙箱让执行环境与宿主机隔离。

在 LangChain 应用中，[`langchain-nvidia-openshell`](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/openshell) 包将 OpenShell 适配到 Deep Agents 的沙箱接口。智能体可在宿主机上使用 `ChatNVIDIA`，工具则通过 `OpenShellSandbox` 后端在 OpenShell 沙箱中执行。

相关资源：

- [LangChain NVIDIA 示例](https://github.com/langchain-samples/langchain-nvidia-samples)包含可运行的 NVIDIA 示例，包括一个用 OpenShell 分析事件的智能体。
- [OpenShell Deep Agent](https://github.com/langchain-ai/openshell-deepagent)是一个在 OpenShell 沙箱中运行的参考编程智能体，由 Deep Agents 编排，并使用 NVIDIA Nemotron。
- [`langchain-nvidia-openshell`](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/openshell)提供 Python 适配器、安装说明、策略指南和 Notebook 演练，适用于在沙箱中使用 Deep Agents。

```python
import openshell
from deepagents import create_deep_agent
from langchain_nvidia_ai_endpoints import ChatNVIDIA
from langchain_nvidia_openshell import OpenShellSandbox

with openshell.Sandbox() as sandbox:
    backend = OpenShellSandbox(sandbox=sandbox)
    agent = create_deep_agent(
        model=ChatNVIDIA(model="nvidia/nemotron-3-ultra-550b-a55b"),
        system_prompt="You are a careful coding agent.",
        backend=backend,
    )
```

## 用 NVIDIA 加速 LangGraph {#accelerate-langgraph-with-nvidia}

`langchain-nvidia-langgraph` 包为 LangGraph 的图提供针对 NVIDIA 优化的执行策略。它在编译时提供两项互补的优化：

- **并行执行**：自动识别相互独立的节点并发运行，消除不必要的串行瓶颈。
- **推测执行**：同时执行条件边的两条分支，路由条件确定后丢弃未选中的分支。

两项优化都不需要修改节点逻辑或图的边。

### 安装 {#install}

```bash
pip install -qU langchain-nvidia-langgraph
```

### 并行执行 {#parallel-execution}

将 LangGraph 的 `StateGraph` 换成 `langchain_nvidia_langgraph.graph` 中的 `StateGraph`；其余图定义保持不变。

```python
from langchain_nvidia_langgraph.graph import StateGraph, OptimizationConfig
from langgraph.graph import END
from typing import TypedDict

class AgentState(TypedDict):
  ...

graph = StateGraph(AgentState)
app = graph.compile(optimization=OptimizationConfig(enable_parallel=True))
```

也可以包装已有的 `StateGraph`：

```
from langgraph.graph import StateGraph as LangGraphStateGraph
graph = LangGraphStateGraph(AgentState)
app = with_app_compile(graph).compile(optimization=OptimizationConfig(enable_parallel=True))
```

使用装饰器明确控制哪些节点参与优化：

```python
from langchain_nvidia_langgraph.graph import sequential, depends_on, speculation_unsafe

# Prevent a node from being parallelized (e.g., it writes to shared state)
@sequential
def write_to_db(state):
    ...

# Declare a dependency not expressed in graph edges
@depends_on("write_to_db")
def next_action(state):
    ...
```

### 推测执行 {#speculative-execution}

编译时通过 `OptimizationConfig` 启用推测执行。执行器并行运行各条件分支，并保留符合最终路由决策的结果。

```python
app = graph.compile(optimization=OptimizationConfig(enable_speculation=True))
```

## 使用 LangSmith 遥测数据优化 NeMo Agent Toolkit {#nemo-agent-toolkit-optimizations-with-langsmith-telemetry}

NVIDIA NeMo Agent Toolkit 是用于构建智能体、分析性能和优化的开源 AI 工具包。开发者只需少量修改即可将 LangChain 与 NeMo Agent Toolkit 配合使用，启用性能分析、评估、GPU 容量规划和自动优化。NeMo Agent Toolkit 可与 LangSmith 互操作。

- [NeMo Agent Toolkit 与 LangChain 快速入门](https://github.com/NVIDIA/NeMo-Agent-Toolkit/blob/develop/examples/frameworks/auto_wrapper/langchain_deep_research/langgraph_deep_research.ipynb)

- [使用 NeMo Agent Toolkit 和 LangSmith 优化 LangChain](https://github.com/NVIDIA/NeMo-Agent-Toolkit/blob/develop/docs/source/run-workflows/observe/observe-workflow-with-langsmith.md)

## 智能体后训练工作流 {#post-training-agent-workflows}

NVIDIA NeMo Gym 为智能体系统提供后训练工作流，包括把 LangGraph 智能体与 Responses API 风格的训练数据及评估循环配合使用的示例。初步调整提示词和运行框架之后，可用这些工作流进一步改善智能体行为，尤其适合工具使用和多步推理任务。

- [NeMo Gym 的 LangGraph 智能体示例](https://github.com/NVIDIA-NeMo/Gym/tree/main/responses_api_agents/langgraph_agent)

## 使用 NeMo Switchyard 路由模型 {#model-routing-with-nemo-switchyard}

实验性的 [`langchain-nvidia-switchyard`](/oss/integrations/middleware/nvidia#model-routing-with-nemo-switchyard) 包让深度智能体可以通过 [NeMo Switchyard](https://github.com/NVIDIA-NeMo/Switchyard) 算法，把每次模型调用路由到现有的不同 LangChain 对话模型。这样就能在同一智能体内组合高效率和高能力的模型，同时仍由 Deep Agents 管理智能体循环、工具、状态和中间件。

该集成提供：

- **通用模型目标**：任意 LangChain `BaseChatModel` 都可以适配为 Switchyard 目标。
- **可插拔路由**：可以使用已安装的 `nemo-switchyard` Python 绑定公开的任意算法，包括基于 LLM 的任务分类以及由信号驱动的 Stage 路由。
- **兼容智能体的中间件**：在路由模型调用时，仍可使用 Deep Agents 的工具绑定、回调、LangChain 追踪及结构化输出。
- **决策元数据**：可在每个返回的 `AIMessage` 上查看选定的模型以及完整的有序路由记录。

### 从源码安装 {#install-from-source}

该包需要 Python 3.12 或更高版本。先从 Switchyard 源码构建 `libsy` 的 Python 绑定，再安装这个集成及 OpenRouter、Deep Agents 依赖：

```bash
git clone https://github.com/NVIDIA-NeMo/Switchyard.git
python -m pip install -e ./Switchyard

git clone https://github.com/langchain-ai/langchain-nvidia.git
python -m pip install -e "./langchain-nvidia/libs/switchyard[openrouter]"
```

### 为深度智能体配置模型路由 {#route-a-deep-agent}

创建两个 LangChain 对话模型，将它们包装成 Switchyard 目标，再向 `SwitchyardRoutingMiddleware` 传入路由算法。传给 `stage_router` 的目标顺序很重要：先传能力较强的目标，再传效率较高的目标。

```python
from deepagents import create_deep_agent
from langchain_openrouter import ChatOpenRouter

from switchyard.libsy import LlmTarget, algorithms
from langchain_nvidia_switchyard import LangChainLlmClient, SwitchyardRoutingMiddleware

efficient_model = ChatOpenRouter(model="nvidia/nemotron-3-ultra-550b-a55b")
capable_model = ChatOpenRouter(model="anthropic/claude-sonnet-4.6")

router = algorithms.stage_router(
    LlmTarget("capable", LangChainLlmClient(capable_model)),
    LlmTarget("efficient", LangChainLlmClient(efficient_model)),
    picker="efficient_first",
    confidence_threshold=0.5,
    recent_window=3,
)

agent = create_deep_agent(
    model=efficient_model,
    middleware=[SwitchyardRoutingMiddleware(router)],
)

result = await agent.ainvoke({
    "messages": [
        {
            "role": "user",
            "content": "Summarize the important files in this project.",
        }
    ]
})
```

高级路由配置、支持的请求和响应数据以及现有局限，请参阅 [`langchain-nvidia-switchyard` 包的 README](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard#readme)。

## 全栈蓝图 {#full-stack-blueprints}

NVIDIA 和 LangChain 合作提供了面向生产的[全栈示例](https://github.com/langchain-ai/deepagents/tree/main/examples)，展示如何将这些组件用于两个企业场景：

- [NVIDIA AI-Q](https://github.com/NVIDIA-AI-Blueprints/aiq/tree/develop)是使用 LangChain Deep Agents 跨企业数据源开展深度研究的蓝图。
- [NVIDIA VSS](https://github.com/NVIDIA-AI-Blueprints/video-search-and-summarization)是使用 LangChain 和 LangGraph 搜索视频并生成摘要的蓝图。

## 更多资源 {#additional-resources}

- [`langchain-nvidia-ai-endpoints` 包的 README](https://github.com/langchain-ai/langchain-nvidia/blob/main/libs/ai-endpoints/README.md)
- [`langchain-nvidia-langgraph` 包](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/langgraph)
- [`langchain-nvidia-switchyard` 包](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/switchyard)
- [Nemotron 模型系列](https://www.nvidia.com/en-us/ai-data-science/foundation-models/nemotron/)
- [`langchain-nvidia-openshell` 包](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/openshell)
- [LangChain NVIDIA 示例](https://github.com/langchain-samples/langchain-nvidia-samples)
- [OpenShell Deep Agent](https://github.com/langchain-ai/openshell-deepagent)
- [NeMo Gym 的 LangGraph 智能体示例](https://github.com/NVIDIA-NeMo/Gym/tree/main/responses_api_agents/langgraph_agent)
- [NVIDIA 大语言模型 NIM 概览](https://docs.nvidia.com/nim/large-language-models/latest/introduction.html)
- [NeMo Retriever 嵌入 NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-embedding/latest/overview.html)
- [NeMo Retriever 重排 NIM 概览](https://docs.nvidia.com/nim/nemo-retriever/text-reranking/latest/overview.html)
- [`ChatNVIDIA` 模型](/oss/integrations/chat/nvidia_ai_endpoints)
- [用于 RAG 工作流的 `NVIDIAEmbeddings` 模型](/oss/integrations/embeddings/nvidia_ai_endpoints)
- [`NVIDIARAGRetriever`](/oss/integrations/retrievers/nvidia)
- NVIDIA 迪纳摩 (https://developer.nvidia.com/dynamo)
