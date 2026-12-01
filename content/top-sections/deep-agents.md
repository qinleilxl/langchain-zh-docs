---
descriptionZh: 用 Deep Agents SDK 构建能规划任务、管理文件上下文、委派子任务的多步骤智能体。
---

# Deep Agents 概览

Deep Agents 是建立在 [LangChain](https://docs.langchain.com/oss/python/langchain/overview) 和 [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) 之上的智能体运行框架（harness）。它适合无法靠一次模型调用完成的任务，例如查阅一组资料、分头提取信息、把中间结果写入文件，然后汇总并检查输出。你可以在自己的进程中运行 SDK，也可以使用 [Managed Deep Agents 托管版](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview)。

## 用 SDK 跑第一个智能体 {#self-host-with-the-sdk}

准备 Python 和你所选模型的凭据。以下示例使用 OpenAI 模型和只读的本地查询函数；如换用其他提供商，请同时替换对应的集成包、模型标识和凭据。模型名称须是你的账号可用的名称。

```bash
pip install -U deepagents langchain-openai
```

在运行环境中设置 `OPENAI_API_KEY` 后，运行以下代码：

```python
from deepagents import create_deep_agent


def get_library_hours(day: str) -> str:
    """查询示例图书馆的开放时间。"""
    if day.lower() in {"sat", "sun", "saturday", "sunday"}:
        return "10:00–16:00"
    return "09:00–18:00"


agent = create_deep_agent(
    model="openai:gpt-4.1-mini",
    tools=[get_library_hours],
    system_prompt="你是图书馆助手。开放时间必须根据查询工具的结果回答。",
)
result = agent.invoke({
    "messages": [{"role": "user", "content": "周日（Sunday）几点开放？"}]
})
print(result["messages"][-1].content)
```

`create_deep_agent` 返回已编译的智能体。你可以直接调用 `invoke`，或通过流式接口观察执行。真实的多步骤任务还可以增加专门的子智能体、持久存储，或自定义后端；不必一开始就配置所有组件。

## 运行框架提供什么 {#core-capabilities}

| 能力 | 在任务里的作用 |
| --- | --- |
| 规划与委派 | 把复杂目标拆成待办；让专门的子智能体在独立上下文中完成某个子任务，再把结果交还给主智能体 |
| 文件工具与后端 | 用文件存放中间产物或长工具输出，需要时再读回；根据后端选择虚拟文件、持久存储或沙盒 |
| 技能与记忆 | 技能在需要时加载任务指南；记忆保留后续任务可以复用的信息，两者的生命周期不同 |
| 上下文管理 | 对长对话做摘要，把大块结果转存到文件，避免所有原始数据一直占用模型上下文 |
| 人工审批 | 在高影响的工具调用前暂停，根据人的决定继续、修改参数或拒绝 |
| 流式输出 | 运行时逐步把消息、工具活动或状态更新交给界面，不必等整次任务结束 |

### 虚拟文件系统 {#virtual-filesystem-access}

智能体可以通过 `ls`、`read_file`、`write_file` 等工具使用文件，用它们保存长结果和中间产物。文件存在哪里由你选择的后端决定；它们不一定是宿主机上的文件。若需要跨线程保存文件，应使用合适的持久后端，并区分各用户或任务的命名空间。

即使工具能够读写文件，也应限制它能访问的路径和权限。让智能体处理外来文档时，最好从只读数据和明确限定的工具开始。需要运行代码时，用隔离的执行环境，不要把工作进程里的个人凭据暴露给沙盒。

## 继续阅读 {#get-started}

- [从零实现深度智能体](/docs/deep-agent-from-scratch/)：逐步理解规划、工具与上下文管理是如何组合起来的。
- [为 Deep Agents 接入检索](/docs/retrieval/)：根据数据规模和任务需求选择检索方式。
- [子智能体](/docs/multi-agent/subagents/)与[人工介入](/docs/human-in-the-loop/)：进一步了解委派和审批模式。
- [Deep Agents 官方快速开始（英文）](https://docs.langchain.com/oss/python/deepagents/quickstart)：构建带搜索工具的完整研究示例。
