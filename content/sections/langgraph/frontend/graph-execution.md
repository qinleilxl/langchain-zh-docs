---
title: "Graph execution"
titleZh: "图的执行过程"
source: "https://docs.langchain.com/oss/python/langgraph/frontend/graph-execution"
descriptionZh: "将多步图流程可视化，显示各节点的状态及流式输出。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 图的执行过程

> 将多步图流程可视化，显示各节点的状态及流式输出。

LangGraph 智能体不是黑盒。每张图都由带**名称的节点**组成，
节点依次或并行完成分类、调研、分析、
汇总等工作。可以用执行卡片将这个流程展示出来：
每个节点一张卡片，显示状态、实时输出内容，
并跟踪整个工作流的完成情况。用户可以看清智能体
正在做什么、进行到了哪一步，以及每一步产出了什么。

这种模式对生产环境中的智能体特别有用，
因为它能把图的结构融入产品体验。无需把整次运行隐藏在一条助手回复里，
你可以直接呈现 LangGraph 内部使用的检查点、节点名称、状态键
和流式元数据。

## 如何把图节点映射到界面卡片 {#how-graph-nodes-map-to-ui-cards}

LangGraph 图定义了一系列节点，每个节点负责一项具体任务。
例如，一个调研流程可以包含：

1. **分类**：识别用户问题的类别。
2. **调研**：收集相关信息。
3. **分析**：根据调研结果得出结论。
4. **汇总**：生成整理好的最终回复。

每个节点把输出写入图状态的某个指定键。
前端无需把这种映射写死。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)
会通过 `stream.subgraphs` 在节点运行时发现各节点，
并为每个观察到的步骤提供一个 [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot)：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// Nodes are discovered automatically — no hardcoded list needed
const graphNodes = [...stream.subgraphs.values()];

// Each snapshot carries the node name and current status
graphNodes.forEach((node) => {
  console.log(node.nodeName, node.status); // "classify", "running"
});
```

用 `node.nodeName` 生成进度条和卡片标题的标签。
将每个快照传给 `useMessages(stream, node)`，即可展示相应节点的流式内容，
不用让界面依赖图状态键的名称。

这套映射成为图与界面之间的约定。
后端开发者可以按需要增加、重命名或重新排列节点；
前端开发者则决定如何显示各状态键，例如用状态徽标、Markdown 面板、
表格、图表、追踪视图或审批卡片。

## 配置 `useStream` {#setting-up-usestream}

照常接入 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。主要用到的属性是 `messages`
（对话消息）和 `subgraphs`（本次运行中发现的图节点）。
把每个发现的子图快照传给选择器，
即可读取属于该节点的消息。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 让流状态具备类型安全性。关于类型推断，参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function PipelineChat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "graph_execution_cards",
  });
  const graphNodes = [...stream.subgraphs.values()];

  return (
    <div>
      <PipelineProgress nodes={graphNodes} isLoading={stream.isLoading} />
      <NodeCardList nodes={graphNodes} stream={stream} isLoading={stream.isLoading} />
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "graph_execution_cards",
});
</script>

<template>
  <div>
    <PipelineProgress
      :nodes="[...stream.subgraphs.value.values()]"
      :is-loading="stream.isLoading.value"
    />
    <NodeCardList
      :nodes="[...stream.subgraphs.value.values()]"
      :stream="stream"
      :is-loading="stream.isLoading.value"
    />
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "graph_execution_cards",
  });
</script>

<div>
  <PipelineProgress nodes={[...stream.subgraphs.values()]} isLoading={stream.isLoading} />
  <NodeCardList
    nodes={[...stream.subgraphs.values()]}
    {stream}
    isLoading={stream.isLoading}
  />
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, computed } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-pipeline-chat",
  template: `
    <div>
      <app-pipeline-progress
        [nodes]="graphNodes()"
        [isLoading]="stream.isLoading()"
      />
      <app-node-card-list
        [nodes]="graphNodes()"
        [stream]="stream"
        [isLoading]="stream.isLoading()"
      />
    </div>
  `,
})
export class PipelineChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "graph_execution_cards",
  });

  graphNodes = computed(() => [...this.stream.subgraphs().values()]);
}
```

## 将流式词元分发给节点 {#routing-streaming-tokens-to-nodes}

随着图输出数据，每个发现的子图快照都会标明它所属的节点。
把快照传给选择器钩子或可组合函数，
就能读取属于该节点的消息：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AIMessage } from "langchain";
import { useMessages, type AnyStream, type SubgraphDiscoverySnapshot } from "@langchain/react";

function NodeCard({
  node,
  stream,
}: {
  node: SubgraphDiscoverySnapshot;
  stream: AnyStream;
}) {
  const messages = useMessages(stream, node);
  const lastAIMessage = messages.find(AIMessage.isInstance);
  const streamingContent = lastAIMessage?.text ?? "";

  return <NodeCardBody node={node} content={streamingContent} />;
}
```

第一个挂载的选择器会为该节点命名空间打开限定范围的订阅。
节点卡片卸载时，订阅会自动释放。

## 判断节点状态 {#determining-node-status}

每个发现的节点都附带当前状态，可直接读取 `node.status`。
发现快照会报告 `"pending"`、`"running"`、`"complete"` 或
`"error"`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
type NodeStatus = SubgraphDiscoverySnapshot["status"];

const status: NodeStatus = node.status;
```

## 构建流程进度条 {#building-the-pipeline-progress-bar}

在顶部添加横向进度条，可让用户一眼看到整个流程。
每一步用一段带标签的进度表示，对应节点完成时填充：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function PipelineProgress({
  nodes,
  isLoading,
}: {
  nodes: SubgraphDiscoverySnapshot[];
  isLoading: boolean;
}) {
  const firstIncompleteIdx = nodes.findIndex((node) => node.status !== "complete");

  return (
    <div className="flex items-center gap-1">
      {nodes.map((node, i) => {
        const isRunning =
          isLoading && node.status !== "complete" && firstIncompleteIdx === i;
        const colors = {
          pending: "bg-gray-200 text-gray-500",
          running: "bg-blue-400 text-white animate-pulse",
          complete: "bg-green-500 text-white",
          error: "bg-red-500 text-white",
        };
        const status = isRunning ? "running" : node.status;

        return (
          <div key={node.id} className="flex items-center">
            <div
              className={`rounded-full px-3 py-1 text-xs font-medium ${colors[status]}`}
            >
              {node.nodeName}
            </div>
            {i < nodes.length - 1 && (
              <div
                className={`mx-1 h-0.5 w-6 ${
                  status === "complete" ? "bg-green-500" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
```

## 构建可折叠的 NodeCard 组件 {#building-collapsible-nodecard-components}

每个节点有自己的卡片。卡片显示状态徽标和内容，
无论内容仍在流式输出还是已经完成；较长的内容可以折叠：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function NodeCard({
  node,
  stream,
}: {
  node: SubgraphDiscoverySnapshot;
  stream: AnyStream;
}) {
  const [open, setOpen] = useState(node.status === "running");
  const messages = useMessages(stream, node);
  const lastAIMessage = messages.find(AIMessage.isInstance);

  useEffect(() => {
    if (node.status === "running") setOpen(true);
    if (node.status === "complete") setOpen(false);
  }, [node.status]);

  return (
    <div className="rounded-lg border bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-4"
      >
        <div className="flex items-center gap-3">
          <h3 className="font-semibold">{node.nodeName}</h3>
          <StatusBadge status={node.status} />
        </div>
        <span className={open ? "rotate-90" : ""}>▶</span>
      </button>

      {open && (
        <div className="border-t px-4 py-3">
          <div className="prose prose-sm max-w-none">
            {lastAIMessage?.text?.trim()
              ? <Markdown>{lastAIMessage.text}</Markdown>
              : <p className="italic text-gray-500">Processing...</p>}
          </div>
        </div>
      )}
    </div>
  );
}
```

## 流式内容与已完成内容 {#streaming-vs-completed-content}

不论内容还在输出，还是已完成，节点卡片都读取限定到该节点的消息。
这样不用假定节点名称与它写入的状态键相同。
例如，在示例图中，`do_research` 写入的键是 `research`：

| 数据来源 | 适用情况 |
| - | - |
| `useMessages(stream, node)` | 渲染属于该节点的流式消息和最终消息。 |
| `stream.values` | 用实际状态键读取整张图的状态，例如最终的 `synthesis` 字段。 |

做法是：在节点卡片上显示该节点最新的 AI 消息，
只有明确需要某个图状态字段时才读取 `stream.values`。

限定到节点的消息与生成它的节点绑定，因此界面可以支持
并行路径，不用根据消息顺序猜测归属。各卡片只处理所属节点
的流式事件，而已经完成的状态值
仍可通过 `stream.values` 获取。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function NodeContent({ stream, node }: { stream: AnyStream; node: SubgraphDiscoverySnapshot }) {
  const messages = useMessages(stream, node);
  const content = messages.find(AIMessage.isInstance)?.text ?? "";

  return <Markdown>{content}</Markdown>;
}
```

> [!TIP]
>
> 流式内容可能包含不完整的词元，或尚未写完的 Markdown。
> 如果要渲染 Markdown，请确保渲染器能妥善处理不完整语法，
> 例如缺少闭合标记的加粗起始符 `**`。

## 组合完整实现 {#putting-it-all-together}

下面是完整的卡片列表，组合了消息分发、状态识别
和卡片渲染：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function NodeCardList({
  nodes,
  stream,
  isLoading,
}: {
  nodes: SubgraphDiscoverySnapshot[];
  stream: AnyStream;
  isLoading: boolean;
}) {
  const firstIncompleteIdx = nodes.findIndex((node) => node.status !== "complete");

  return (
    <div className="space-y-3">
      {nodes.map((node, i) => {
        const isComplete = node.status === "complete";
        const isRunning = isLoading && !isComplete && firstIncompleteIdx === i;
        if (!isComplete && !isRunning) return null;

        return <NodeCard key={node.id} node={node} stream={stream} />;
      })}
    </div>
  );
}
```

## 应用场景 {#use-cases}

需要看清执行过程的多步流程，
都适合使用图执行卡片，例如：

* **调研**：分类 → 收集来源 → 分析 →
  汇总成报告。
* **内容生成**：列提纲 → 起草 → 核实事实 → 编辑 → 发布。
* **数据处理**：导入 → 验证 → 转换 → 聚合 → 导出。
* **代码生成**：理解需求 → 设计架构 → 编写
  代码 → 审查 → 测试。
* **决策流程**：收集背景 → 评估选项 → 为备选方案
  打分 → 提出建议。

## 处理动态流程 {#handling-dynamic-pipelines}

图不一定有固定的节点集合。有的流程会根据输入增加或跳过节点。
发现映射只包含当前线程中
实际观察到的节点：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const activeNodes = [...stream.subgraphs.values()];
```

这样，界面只会为本次执行实际用到的节点显示卡片，
避免出现空白占位卡片。

> [!NOTE]
>
> 如果图有条件分支，例如简单事实类问题跳过“调研”，
> 被跳过的节点不会出现在 `stream.subgraphs` 中。
> 进度条可以只显示实际发现的节点，
> 也可以把流程中预期存在、但没有对应快照的节点显示为灰色。

## 最佳实践 {#best-practices}

* **从流中发现节点。** 根据 `stream.subgraphs` 渲染卡片，
  不要写死预期节点。只有实际运行后，条件分支中的节点
  才会出现在流中。
* **把状态键作为界面约定。** 确定哪些图输出会稳定提供给前端，
  并把这些状态键记录在
  图定义旁边。
* **为节点卡片使用限定到节点的消息。** 无论节点仍在输出还是已经完成，
  这些消息都能使用，并且不会让界面卡片依赖状态键名称。
* **自动折叠已完成的节点。** 流程较长时，自动折叠完成的
  卡片，让用户能集中关注当前步骤。
* **显示预计耗时。** 如果有各节点耗时的历史数据，
  可以显示时间估计，让用户有所预期。
* **添加整体进度提示。** 除了各节点卡片，还可以在流程视图顶部
  显示总进度条，例如“第 2 步，共 4 步”。
* **按节点处理错误。** 如果某个节点失败，在该节点的卡片上显示错误，
  不要折叠整个流程。其他节点
  仍可能正常完成。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/frontend/graph-execution.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
