---
title: "Cerebras integrations"
titleZh: "Cerebras 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/cerebras"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Cerebras。"
---

# Cerebras 集成

Cerebras 开发了全球规模最大、速度最快的 AI 处理器 Wafer-Scale Engine-3（WSE-3）。由 WSE-3 驱动的 Cerebras CS-3 开创了一类全新的 AI 超级计算机，为生成式 AI 的训练和推理树立了新的标准，兼具卓越的性能和可扩展性。

选择 Cerebras 作为推理服务提供商，你可以：
- 以前所未有的速度执行 AI 推理任务。
- 以高吞吐量构建商用应用。
- 通过其集群技术轻松扩展 AI 工作负载。

可快速、轻松地将多台 CS-3 组成集群，构建全球规模最大的 AI 超级计算机，由此简化超大模型的部署和运行。多家领先企业、研究机构和政府已使用 Cerebras 的方案开发专有模型，并训练广泛使用的开源模型。

如需体验 Cerebras 的技术，可访问其[网站](https://cerebras.ai)获取更多资源，了解如何通过 Cerebras Cloud 或本地部署使用这些技术。

有关 Cerebras Cloud 的详情，请访问 [cloud.cerebras.ai](https://cloud.cerebras.ai/)。API 参考见 [inference-docs.cerebras.ai](https://inference-docs.cerebras.ai/)。

## 安装与配置 {#installation-and-setup}
安装集成包：

```bash pip
pip install langchain-cerebras
```

```bash uv
uv add langchain-cerebras
```

## API 密钥 {#api-key}
从 [cloud.cerebras.ai](https://cloud.cerebras.ai/) 获取 API 密钥，并将其添加到环境变量：
```
export CEREBRAS_API_KEY="your-api-key-here"
```

## 对话模型 {#chat-model}
请参阅[使用示例](/oss/integrations/chat/cerebras)。
