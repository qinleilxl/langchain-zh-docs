---
title: "OpenAI integrations"
titleZh: "OpenAI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/openai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OpenAI。"
---

# OpenAI 集成

本页介绍 LangChain 与 [OpenAI](https://en.wikipedia.org/wiki/OpenAI) 的全部集成。

## 模型接口 {#model-interfaces}

<CardGroup cols={2}>
<Card title="ChatOpenAI" href="/oss/integrations/chat/openai" cta="快速入门" icon="message" arrow rich>
OpenAI 对话模型。
</Card>
<Card title="OpenAIClassifier" href="/oss/integrations/decision_models/openai_classifier" cta="快速入门" icon="arrows-split" arrow rich>
通过与其他提供商共用的标准决策模型接口使用 OpenAI 决策。
</Card>
<Card title="OpenAIDecisions" href="/oss/integrations/decision_models/openai" cta="快速入门" icon="arrows-split" arrow rich>
直接使用原生 OpenAI Decisions API 的请求和响应格式。
</Card>
<Card title="AzureChatOpenAI" href="/oss/integrations/chat/azure_chat_openai" cta="快速入门" icon="brand-windows" arrow rich>
具有企业功能的 Azure OpenAI 对话模型。
</Card>
<Card title="OpenAIEmbeddings" href="/oss/integrations/embeddings/openai" cta="快速入门" icon="stack-2" arrow rich>
OpenAI 嵌入模型。
</Card>
<Card title="AzureOpenAIEmbeddings" href="/oss/integrations/embeddings/azure_openai" cta="快速入门" icon="brand-windows" arrow rich>
具有企业功能的 Azure OpenAI 嵌入模型。
</Card>
</CardGroup>

## 其他 {#other}

<CardGroup cols={2}>
<Card title="OpenAI" href="/oss/integrations/llms/openai" cta="快速入门" icon="cursor-text" arrow rich>
OpenAI 旧版文本补全模型。
</Card>
<Card title="AzureOpenAI" href="/oss/integrations/llms/azure_openai" cta="快速入门" icon="brand-windows" arrow rich>
Azure 托管的 OpenAI 旧版文本补全模型的包装器。
</Card>
<Card title="OpenAIModerationMiddleware" href="/oss/integrations/middleware/openai#content-moderation" cta="快速入门" icon="link" arrow rich>
检测可能含有仇恨、暴力等内容的文本。
</Card>
</CardGroup>
