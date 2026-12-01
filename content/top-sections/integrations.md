---
descriptionZh: 给 LangChain 接入聊天模型、嵌入模型、工具、向量存储和其他组件；了解如何选包、配置凭据与验证兼容性。
---

# Python 集成

LangChain 为不同供应商提供一组相通的 Python 接口。许多供应商的实现放在独立的 `langchain-<provider>` 包中，你可以只安装所需集成。统一接口能减少更换供应商时的代码修改，但不会消除功能差异：例如，同一供应商的不同模型也可能拥有不同的工具调用、结构化输出或多模态能力。

## 按组件选择 {#components}

| 要解决的问题 | 所需组件 | 中文资料 |
| --- | --- | --- |
| 生成回复、决定调用工具、解析消息 | 聊天模型 | [模型](/docs/models/) · [消息](/docs/messages/) |
| 按含义查找文本 | 嵌入模型、向量存储、检索器 | [语义搜索教程](/docs/knowledge-base/) |
| 读取 PDF 等外部来源 | 文档加载器、文本切分器 | [构建知识库](/docs/knowledge-base/) |
| 让智能体查询业务系统或采用第三方能力 | 工具、工具包、MCP | [工具](/docs/tools/) · [MCP](/docs/mcp/index/) |
| 在模型或工具调用前后插入逻辑 | 中间件 | [内置中间件](/docs/middleware/built-in/) |
| 保存图状态，或者隔离智能体执行环境 | 检查点后端、沙盒 | [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) · [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) |

## 常见提供商与 Python 包 {#popular-providers}

| 提供商 | 安装包 | 用途 |
| --- | --- | --- |
| OpenAI | `langchain-openai` | 对话、嵌入及其他受支持的模型能力 |
| Anthropic | `langchain-anthropic` | Claude 聊天模型 |
| Google（GenAI） | `langchain-google-genai` | Gemini 聊天和嵌入等能力 |
| AWS | `langchain-aws` | Amazon Bedrock 等 AWS 服务 |
| Ollama | `langchain-ollama` | 连接本地或自建 Ollama 服务 |
| Qdrant | `langchain-qdrant` | 向量存储与检索 |
| Chroma | `langchain-chroma` | 向量存储与检索 |
| Tavily | `langchain-tavily` | 搜索等工具 |

表格只列常见选项。[官方英文集成目录](https://docs.langchain.com/oss/python/integrations/providers/all_providers)覆盖更多提供商，[官方聊天模型目录（英文）](https://docs.langchain.com/oss/python/integrations/chat)可用于查对具体模型能力和初始化示例。

## 接入一个聊天模型 {#connect-a-chat-model}

先创建 Python 环境，再安装框架和提供商包。以下以 OpenAI 为例：

```bash
pip install -U langchain langchain-openai
```

在运行环境中配置 `OPENAI_API_KEY`，再发出一条简单的请求：

```python
from langchain.chat_models import init_chat_model

model = init_chat_model("openai:gpt-4.1-mini")
reply = model.invoke("用一句话解释语义搜索。")
print(reply.content)
```

把示例中的模型名换成你的账户可用的模型。加入生产流程前，用一条真实但不含敏感数据的请求测试；如果依赖工具调用、流式输出或结构化结果，分别验证这些能力。对检索集成，还应检查嵌入维度和索引配置，并确认查询和入库使用兼容的嵌入模型。对于凭据和版本问题，先看 [安装](/docs/install/) 和 [模型](/docs/models/) 中文文档。

要构建自己的集成，可继续阅读 [参与贡献](https://docs.langchain.com/oss/python/contributing/overview)。
