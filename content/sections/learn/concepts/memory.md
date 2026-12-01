---
title: Memory overview
titleZh: 记忆概览
source: https://docs.langchain.com/oss/python/concepts/memory
status: translated
descriptionZh: 了解短期记忆、长期记忆及其作用范围，以及怎样写入和检索智能体记忆。
---

# 记忆概览

[记忆](/oss/python/langgraph/add-memory)用来保留之前的交互信息。对 AI 智能体而言，记忆十分重要：智能体借此记住之前的交互、吸收反馈并适应用户偏好。随着任务变得更复杂、交互次数增多，记忆对效率与体验都愈发关键。

本概念指南按照记忆的检索范围区分两类：

- [短期记忆](#short-term-memory)，也称[线程](/oss/python/langgraph/checkpointers#threads)范围的记忆，通过在一个会话内保留消息历史来跟进当前对话。LangGraph 把短期记忆作为智能体[状态](/oss/python/langgraph/graph-api#state)的一部分。状态通过[检查点存储器](/oss/python/langgraph/checkpointers#checkpoints)持久保存到数据库，使线程可以随时恢复。调用图或完成一个步骤时更新短期记忆，每个步骤开始时读取状态。
- [长期记忆](#long-term-memory)跨会话保存用户或应用级信息，并在不同对话线程间共享。可在**任意时间**、从**任意线程**检索。它的范围由自定义命名空间决定，不局限于一个线程 ID。LangGraph 提供[存储](/oss/python/langgraph/stores)（[参考文档](https://reference.langchain.com/python/langgraph.store/base/BaseStore)）用于保存和检索长期记忆。

![短期记忆按线程保留，长期记忆可跨线程使用](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/short-vs-long.png?fit=max&auto=format&n=dL5Sn6Cmy9pwtY0V&q=85&s=62665893848db800383dffda7367438a)

## 短期记忆 {#short-term-memory}

[短期记忆](/oss/python/langgraph/add-memory#add-short-term-memory)让应用记住一个[线程](/oss/python/langgraph/checkpointers#threads)或一次对话内的历史交互。线程将会话中的多次交互组织在一起，类似电子邮件把消息归到同一个会话串。

LangGraph 将短期记忆作为智能体状态的一部分，并在线程范围内通过检查点持久保存。状态除了对话历史，还可以包含上传文件、检索出的文档、生成的产物等数据。将它们保存在图状态中，智能体就能访问本次对话的完整上下文，同时保持线程之间相互隔离。

### 管理短期记忆 {#manage-short-term-memory}

对话历史是最常见的短期记忆。较长的对话对当前的大语言模型是个挑战：完整历史可能超出模型的上下文窗口，导致本次调用无法恢复。即使模型支持这么长的上下文，多数模型也会在长上下文中表现不佳。过时或偏离主题的内容会干扰模型，响应也会更慢、成本更高。

聊天模型通过消息接收上下文，包括开发者提供的指令（系统消息）和用户输入（人类消息）。聊天应用中，用户输入和模型响应通常交替出现，消息列表会越积越长。由于上下文窗口有限，包含大量令牌的消息列表也会增加成本，不少应用可以主动移除或遗忘过时信息。

![筛除对话历史中的过时或无关消息](https://mintcdn.com/langchain-5e9cc07a/-_xGPoyjhyiDWTPJ/oss/images/filter.png?fit=max&auto=format&n=-_xGPoyjhyiDWTPJ&q=85&s=89c50725dda7add80732bd2096e07ef2)

常见的消息管理方法见[添加和管理记忆](/oss/python/langgraph/add-memory#manage-short-term-memory)。

## 长期记忆 {#long-term-memory}

LangGraph 的[长期记忆](/oss/python/langgraph/add-memory#add-long-term-memory)让系统跨对话或会话保留信息。与**线程范围内**的短期记忆不同，长期记忆保存在自定义命名空间下。

长期记忆没有一种适合所有场景的实现。可以从以下问题出发选择方案：

- 需要哪类记忆？人类用记忆保存事实（[语义记忆](#semantic-memory)）、经历（[情景记忆](#episodic-memory)）与规则（[程序性记忆](#procedural-memory)）。AI 智能体也可使用这几类记忆。例如，它可以记住某个用户的具体信息，以完成任务。
- [何时更新记忆？](#writing-memories)可以在应用的主执行路径上更新，通常由智能体在回复前决定要记住的事实；也可以用后台异步任务生成记忆。后面将[比较两种方式](#writing-memories)的取舍。

不同应用需要不同记忆。虽然不能完全类比，但了解[人类记忆的类型](https://www.psychologytoday.com/us/basics/memory/types-of-memory?ref=blog.langchain.dev)仍然有帮助。一些研究（如 [CoALA 论文](https://arxiv.org/pdf/2309.02427)）已将这些人类记忆类型与智能体中的记忆对应起来。

| 记忆类型 | 保存内容 | 人的例子 | 智能体的例子 |
| --- | --- | --- | --- |
| [语义记忆](#semantic-memory) | 事实 | 上学时学到的知识 | 关于用户的事实 |
| [情景记忆](#episodic-memory) | 经历 | 自己过去做过的事情 | 智能体以前采取的行动 |
| [程序性记忆](#procedural-memory) | 指令 | 本能或动作技能 | 智能体的系统提示词 |

### 语义记忆 {#semantic-memory}

在人类和 AI 智能体中，[语义记忆](https://en.wikipedia.org/wiki/Semantic_memory)都用于保留具体事实与概念。人类的语义记忆包括从学校学到的知识，以及对概念及其关系的理解。智能体常用它记住以往交互中的事实或概念，以提供个性化体验。

> [!NOTE]
>
> 语义记忆并不是「语义搜索」。语义记忆是心理学术语，指保存事实和知识；语义搜索是一种按含义查找相似内容的方法，通常使用嵌入，不依赖精确匹配。

管理语义记忆有不同方法。

#### 档案 {#profile}

可以用一份持续更新的档案来记录用户、组织或其他实体（也可以是智能体自身）的具体信息，且范围明确。档案通常是一个 JSON 文档，由你选定能描述应用领域的键值对组成。

使用档案时，每次应当**更新**现有档案。因此，要传入上一版档案，[让模型生成新版档案](https://github.com/langchain-ai/memory-template)，或生成应用于旧档案的 [JSON 补丁](https://github.com/hinthornw/trustcall)。档案越大越容易出错，可以拆成多份文档，或在生成时使用严格解码，以保证记忆模式始终有效。

![读取旧档案并生成新的档案](https://mintcdn.com/langchain-5e9cc07a/ybiAaBfoBvFquMDz/oss/images/update-profile.png?fit=max&auto=format&n=ybiAaBfoBvFquMDz&q=85&s=8843788f6afd855450986c4cc4cd6abf)

#### 文档集合 {#collection}

也可以把记忆保存成持续更新和扩展的文档集合。每条记忆的范围更窄，更容易生成，因此不容易逐渐遗失信息。大语言模型生成一个新对象来表示新信息，比把新信息与既有档案合并更容易，所以文档集合通常能提高[后续检索的召回率](https://en.wikipedia.org/wiki/Precision_and_recall)。

不过，这会让记忆更新变得复杂。模型需要删除或更新列表中已有的条目，可能难以准确做到。有些模型倾向于添加过多新条目，另一些倾向于过度更新。可参考 [Trustcall](https://github.com/hinthornw/trustcall) 软件包的做法，并考虑用 [LangSmith](https://docs.langchain.com/langsmith/evaluation) 等工具评估和调整行为。

文档集合也让列表中的记忆**搜索**变得更复杂。`Store` 目前支持[语义搜索](https://reference.langchain.com/python/langgraph.store/base/SearchOp/query)和[按内容过滤](https://reference.langchain.com/python/langgraph.store/base/SearchOp/filter)。

此外，使用集合可能难以向模型提供全面的上下文。每条记忆虽可遵循特定模式，但该结构不一定能捕捉各项记忆的关系或完整背景。因此，模型用它们生成回复时可能缺少关键信息，而统一档案通常更容易提供这些信息。

![逐条增加、更新或删除文档集合中的记忆](https://mintcdn.com/langchain-5e9cc07a/ybiAaBfoBvFquMDz/oss/images/update-list.png?fit=max&auto=format&n=ybiAaBfoBvFquMDz&q=85&s=38851b242981cc87128620091781f7c9)

无论怎样管理，关键在于让智能体以语义记忆作为[回复的依据](/oss/python/deepagents/retrieval)，使交互更贴近用户与问题。

### 情景记忆 {#episodic-memory}

在人类和 AI 智能体中，[情景记忆](https://en.wikipedia.org/wiki/Episodic_memory)都用于回忆过往事件或行动。[CoALA 论文](https://arxiv.org/pdf/2309.02427)的区分很清晰：语义记忆记录事实，情景记忆记录**经历**。智能体常借助情景记忆回想怎样完成任务。

在实际应用中，情景记忆常通过少样本提示来实现。智能体从之前的任务序列学习怎样正确完成任务。有时与其描述要求，不如给出示范，而大语言模型善于从示例学习。少样本学习让你借助输入输出示例来[为模型编程](https://x.com/karpathy/status/1627366413840322562)，只需更新提示词便可展示预期行为。虽然有多种生成少样本示例的最佳实践，难点往往是根据用户输入选出最相关的示例。

记忆[存储](/oss/python/langgraph/stores)只是存放少样本示例的一种方式。如需由开发者更多地掌控，或把少样本示例与评估体系更紧密地结合，也可用 [LangSmith 数据集](https://docs.langchain.com/langsmith/manage-datasets)存放数据，再自行编写检索逻辑，根据用户输入选择最相关的示例。

可阅读两篇博客，分别介绍[用少样本提示改进工具调用表现](https://blog.langchain.dev/few-shot-prompting-to-improve-tool-calling-performance/)和[用少样本示例让作为评审的模型贴近人类偏好](https://blog.langchain.dev/aligning-llm-as-a-judge-with-human-preferences/)。

### 程序性记忆 {#procedural-memory}

在人类和 AI 智能体中，[程序性记忆](https://en.wikipedia.org/wiki/Procedural_memory)用于记住执行任务的规则。对人而言，它就像内化了怎样完成某件事的知识，例如靠基本动作与平衡技能骑自行车。与之相对，情景记忆是回忆具体经历，例如第一次不用辅助轮骑车，或某次风景优美的骑行。对智能体而言，程序性记忆由模型权重、智能体代码和提示词共同构成，并决定智能体的行为。

实践中，智能体较少修改自身模型权重或重写代码，改写自身提示词则更常见。

可以通过[反思（Reflection）](https://blog.langchain.dev/reflection-agents/)或元提示来改进智能体指令。做法是把当前指令（如系统提示词）、近期对话或明确的用户反馈一起作为输入，让智能体据此调整自己的指令。难以预先定好指令的任务尤其适合这种方法，因为智能体可以从交互中学习并调整。

例如，LangChain 构建过一个[推文生成器](https://www.youtube.com/watch?v=Vn8A3BxfplE)，用外部反馈和提示词改写，为 Twitter 生成高质量的论文摘要。很难预先写好具体的摘要提示词，但用户相对容易评价生成的推文，并指出如何改进摘要。

下面的伪代码展示如何用 LangGraph 记忆[存储](/oss/python/langgraph/stores)实现。先用存储保存提示词，`update_instructions` 节点读取当前提示词和 `state["messages"]` 中记录的用户反馈，更新后写回；`call_model` 再读取新版提示词并生成回复。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Node that *uses* the instructions
def call_model(state: State, store: BaseStore):
    namespace = ("agent_instructions", )
    instructions = store.get(namespace, key="agent_a")[0]
    # Application logic
    prompt = prompt_template.format(instructions=instructions.value["instructions"])
    ...

# Node that updates instructions
def update_instructions(state: State, store: BaseStore):
    namespace = ("instructions",)
    instructions = store.search(namespace)[0]
    # Memory logic
    prompt = prompt_template.format(instructions=instructions.value["instructions"], conversation=state["messages"])
    output = llm.invoke(prompt)
    new_instructions = output['new_instructions']
    store.put(("agent_instructions",), "agent_a", {"instructions": new_instructions})
    ...
```

![读取、更新并使用智能体指令](https://mintcdn.com/langchain-5e9cc07a/ybiAaBfoBvFquMDz/oss/images/update-instructions.png?fit=max&auto=format&n=ybiAaBfoBvFquMDz&q=85&s=13644c954ed79a45b8a1a762b3e39da1)

### 写入记忆 {#writing-memories}

智能体写入记忆主要有两种方式：[在主执行路径写入](#in-the-hot-path)，或[在后台写入](#in-the-background)。

![主执行路径与后台写入记忆的流程对比](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/hot_path_vs_background.png?fit=max&auto=format&n=dL5Sn6Cmy9pwtY0V&q=85&s=edd006d6189dc29a2edcba57c41fd744)

#### 在主执行路径写入 {#in-the-hot-path}

运行时生成记忆有利也有弊。好处是可以实时更新，新记忆立即能供后续交互使用；过程也更透明，可以在创建并保存记忆时通知用户。

如果智能体需要借助新工具来决定保存哪些信息，应用会变得更复杂。推理哪些内容值得保存也会增加响应延迟。智能体还须在生成记忆与其他职责之间切换，可能影响记忆的数量和质量。

例如，ChatGPT 使用 [`save_memories`](https://openai.com/index/memory-and-new-controls-for-chatgpt/) 工具以内容字符串的形式插入或更新记忆，每条用户消息都要判断是否及如何使用它。也可参考 [memory-agent 模板](https://github.com/langchain-ai/memory-agent)。

#### 在后台写入 {#in-the-background}

将记忆生成放到单独的后台任务中，不会让主应用多等一段时间，也能把应用逻辑与记忆管理分开，让智能体专注于完成任务。还可以灵活安排生成时机，避免重复工作。

这种方式也有难点。如果更新不够频繁，其他线程可能无法及时获得新上下文，因此要选择合适的更新频率和触发条件。常用策略包括：等待一定时间后执行（发生新事件则重新计时）、按 cron 计划执行，或交给用户或应用逻辑手动触发。

可参考 [memory-service 模板](https://github.com/langchain-ai/memory-template)。

### 记忆存储 {#memory-storage}

LangGraph 将长期记忆作为 JSON 文档保存在[存储](/oss/python/langgraph/stores)中。每条记忆属于自定义 `namespace`（类似文件夹），并有独立的 `key`（类似文件名）。命名空间往往包含用户或组织 ID 等标签，用来分层组织信息。跨命名空间搜索可以利用内容过滤器。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.store.memory import InMemoryStore


def embed(texts: list[str]) -> list[list[float]]:
    # Replace with an actual embedding function or LangChain embeddings object
    return [[1.0, 2.0] * len(texts)]


# InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
store = InMemoryStore(index={"embed": embed, "dims": 2})
user_id = "my-user"
application_context = "chitchat"
namespace = (user_id, application_context)
store.put(
    namespace,
    "a-memory",
    {
        "rules": [
            "User likes short, direct language",
            "User only speaks English & python",
        ],
        "my-key": "my-value",
    },
)
# get the "memory" by ID
item = store.get(namespace, "a-memory")
# search for "memories" within this namespace, filtering on content equivalence, sorted by vector similarity
items = store.search(
    namespace, filter={"my-key": "my-value"}, query="language preferences"
)
```

有关记忆存储的更多信息，见[持久化指南](/oss/python/langgraph/stores)。

## 了解更多 {#learn-more}

- [上下文概览](/oss/python/concepts/context)
- [LangChain 中的短期记忆](/oss/python/langchain/short-term-memory)
- [LangGraph 中的记忆](/oss/python/langgraph/add-memory)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/concepts/memory.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
