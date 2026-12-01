---
title: "Shale protocol integrations"
titleZh: "Shale Protocol 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/shaleprotocol"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Shale Protocol。"
---

# Shale Protocol 集成

[Shale Protocol](https://shaleprotocol.com) 为开放大语言模型提供可用于生产环境的推理 API。API 托管在可高度扩展的云 GPU 基础设施上，接入后即可使用。

免费层级支持每个密钥每天最多 1,000 次请求，旨在降低使用大语言模型构建生成式 AI 应用的门槛。

借助 Shale Protocol，开发者和研究人员可以免费创建应用并探索开放大语言模型的能力。

本页介绍如何将 Shale-Serve API 接入 LangChain。

截至 2023 年 6 月，API 默认支持 Vicuna-13B。后续版本计划支持更多大语言模型，如 Falcon-40B。

## 操作步骤 {#how-to}

### 1. 在 https://shaleprotocol.com 查找 Discord 链接，并通过 Discord 的 “Shale bot” 生成 API 密钥。无需信用卡，也没有试用期；这是长期免费的层级，每个 API 密钥每天限 1,000 次请求 {#1-find-the-link-to-our-discord-on-httpsshaleprotocolcom-generate-an-api-key-through-the-shale-bot-on-our-discord-no-credit-card-is-required-and-no-free-trials-its-a-forever-free-tier-with-1k-limit-per-day-per-api-key}

### 2. 使用 https://shale.live/v1 直接替换 OpenAI API {#2-use-httpsshalelivev1-as-openai-api-drop-in-replacement}

例如：

```python
from langchain_openai import OpenAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser

import os
os.environ['OPENAI_API_BASE'] = "https://shale.live/v1"
os.environ['OPENAI_API_KEY'] = "ENTER YOUR API KEY"

llm = OpenAI()

template = """Question: {question}

# Answer: Let's think step by step."""

prompt = PromptTemplate.from_template(template)


llm_chain = prompt | llm | StrOutputParser()

question = "What NFL team won the Super Bowl in the year Justin Beiber was born?"

llm_chain.invoke(question)

```
