---
title: "Tensorlake integrations"
titleZh: "Tensorlake 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/tensorlake"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Tensorlake。"
---

# Tensorlake 集成

Tensorlake 是一个 AI 数据云，可将非结构化数据可靠地转换成 AI 应用可直接摄取的格式。

`langchain-tensorlake` 软件包集成了 [Tensorlake](https://tensorlake.ai) 和 [LangChain](https://langchain.com)，
支持构建复杂的文档处理智能体，并提供签名检测等增强解析功能。

## Tensorlake 功能概览 {#tensorlake-feature-overview}

Tensorlake 提供以下工具：
- 提取：按照模式提取结构化数据，从文档中取出指定字段。
- 解析：将文档转换为 Markdown，以便构建 RAG 或知识图谱系统。
- 编排：构建可编程工作流，大规模摄取并丰富文档、文本、音频和视频等数据。

详情见 [docs.tensorlake.ai](https://docs.tensorlake.ai/introduction)。

---

## 安装 {#installation}

```bash pip
pip install -U langchain-tensorlake
```

```bash uv
uv add langchain-tensorlake
```

---

## 示例 {#examples}

查看[完整教程](https://docs.tensorlake.ai/examples/tutorials/real-estate-agent-with-langgraph-cli)，了解如何用 `langchain-tensorlake` 工具检测非结构化文档中的签名。

也可通过[此 Colab 笔记本](https://colab.research.google.com/drive/1VRWIPCWYnjcRtQL864Bqm9CJ6g4EpRqs?usp=sharing)快速上手。

---
## 快速入门 {#quick-start}

### 1. 配置环境 {#1-set-up-your-environment}

设置以下环境变量，配置 Tensorlake 和 OpenAI 的凭据：
```
export TENSORLAKE_API_KEY="your-tensorlake-api-key"
export OPENAI_API_KEY = "your-openai-api-key"
```

从 [Tensorlake Cloud 控制台](https://cloud.tensorlake.ai/)获取 Tensorlake API 密钥。新用户可获得 100 个免费额度。

### 2. 导入所需软件包 {#2-import-necessary-packages}

```python
from langchain_tensorlake import document_markdown_tool
from langchain.agents import create_agent
import asyncio
import os
```

### 3. 构建签名检测智能体 {#3-build-a-signature-detection-agent}

```python
async def main(question):
    # Create the agent with the Tensorlake tool
    agent = create_agent(
            model="gpt-5.4-mini",
            tools=[document_markdown_tool],
            system_prompt=(
                """
                I have a document that needs to be parsed. \n\nPlease parse this document and answer the question about it.
                """
            ),
            name="real-estate-agent",
        )

    # Run the agent
    result = await agent.ainvoke({"messages": [{"role": "user", "content": question}]})

    # Print the result
    print(result["messages"][-1].content)
```

*注意：* 强烈建议将 `openai` 设为智能体模型，以便智能体正确设置解析参数。

### 4. 使用示例 {#4-example-usage}

```python
# Define the path to the document to be parsed
path = "path/to/your/document.pdf"

# Define the question to be asked and create the agent
question = f"What contextual information can you extract about the signatures in my document found at {path}?"

if __name__ == "__main__":
    asyncio.run(main(question))
```

## 获取帮助 {#need-help}

可以在 [Slack](https://join.slack.com/t/tensorlakecloud/shared_invite/zt-32fq4nmib-gO0OM5RIar3zLOBm~ZGqKg) 或
[GitHub 软件包仓库](https://github.com/tensorlakeai/langchain-tensorlake)中直接联系团队。
