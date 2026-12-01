---
title: "Helicone integrations"
titleZh: "Helicone 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/helicone"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Helicone。"
---

# Helicone 集成

本页介绍如何在 LangChain 中使用 [Helicone](https://helicone.ai) 生态系统。

## Helicone 是什么？ {#what-is-helicone}

Helicone 是一个[开源](https://github.com/Helicone/helicone)可观测性平台，代理发往 OpenAI 的流量，并呈现成本、延迟和用量指标。


## 快速入门 {#quick-start}

在 LangChain 环境中添加以下参数即可：

```bash
export OPENAI_API_BASE="https://oai.hconeai.com/v1"
```

然后前往 [helicone.ai](https://www.helicone.ai/signup) 创建账号，并在仪表板中添加 OpenAI API 密钥，即可查看日志。


## 如何启用 Helicone 缓存 {#how-to-enable-helicone-caching}

```python
from langchain_openai import OpenAI
import openai
openai.api_base = "https://oai.hconeai.com/v1"

llm = OpenAI(temperature=0.9, headers={"Helicone-Cache-Enabled": "true"})
text = "What is a helicone?"
print(llm.invoke(text))
```

[Helicone 缓存文档](https://docs.helicone.ai/features/advanced-usage/caching)

## 如何使用 Helicone 自定义属性 {#how-to-use-helicone-custom-properties}

```python
from langchain_openai import OpenAI
import openai
openai.api_base = "https://oai.hconeai.com/v1"

llm = OpenAI(temperature=0.9, headers={
        "Helicone-Property-Session": "24",
        "Helicone-Property-Conversation": "support_issue_2",
        "Helicone-Property-App": "mobile",
      })
text = "What is a helicone?"
print(llm.invoke(text))
```

[Helicone 属性文档](https://docs.helicone.ai/features/advanced-usage/custom-properties)
