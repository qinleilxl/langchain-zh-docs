---
title: "any-llm integrations"
titleZh: "any-llm 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/anyllm"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 any-llm。"
---

# any-llm 集成

> [any-llm](https://github.com/mozilla-ai/any-llm) 提供统一接口，可调用 OpenAI、Anthropic、Google 的模型、通过 Ollama 或 LocalAI 运行的本地模型，以及[更多提供商的模型](https://mozilla-ai.github.io/any-llm/providers/)。只需修改一个字符串，即可切换提供商。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-anyllm
```

```bash uv
uv add langchain-anyllm
```

需要为所选的提供商准备相应的 API 密钥。可通过 `api_key` 参数传入密钥，也可将其设为环境变量（如 `OPENAI_API_KEY`、`ANTHROPIC_API_KEY`）。各提供商的具体要求请参阅 [any-llm 文档](https://mozilla-ai.github.io/any-llm/providers/)。

## 对话模型 {#chat-models}

```python
from langchain_anyllm import ChatAnyLLM
```

---

## API 参考 {#api-reference}

关于 `ChatAnyLLM` 的所有功能和配置，请参阅 [API 参考](https://github.com/mozilla-ai/langchain-any-llm)。
