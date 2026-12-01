---
title: "Fireworks integrations"
titleZh: "Fireworks 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/fireworks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Fireworks AI。"
---

# Fireworks 集成

[Fireworks AI](https://fireworks.ai/) 托管开源和专有语言模型，并提供快速推理。`langchain-fireworks` 包为 Fireworks API 实现了 LangChain 的对话和嵌入接口。

## 安装和设置 {#installation-and-setup}


```bash pip
pip install langchain-fireworks
```

```bash uv
uv add langchain-fireworks
```



在 [fireworks.ai](https://app.fireworks.ai/login) 获取 API 密钥，然后设置环境变量 `FIREWORKS_API_KEY`。

## 模型接口 {#model-interfaces}

<CardGroup cols={2}>
<Card title="ChatFireworks" href="/oss/integrations/chat/fireworks" cta="快速入门" icon="message" arrow rich>
用于访问 Fireworks AI 所托管对话模型的接口。
</Card>
<Card title="FireworksEmbeddings" href="/oss/integrations/embeddings/fireworks" cta="快速入门" icon="layers-difference" arrow rich>
由 Fireworks AI 提供的嵌入模型。
</Card>
</CardGroup>
