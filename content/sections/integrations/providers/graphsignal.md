---
title: "Graphsignal integrations"
titleZh: "Graphsignal 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/graphsignal"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Graphsignal。"
---

# Graphsignal 集成

本页介绍如何使用 [Graphsignal](https://app.graphsignal.com) 追踪和监控 LangChain。Graphsignal 让你全面了解应用的运行情况，包括各条链和各个工具的延迟明细、带完整上下文的异常、数据监控、算力及 GPU 利用率，以及 OpenAI 成本分析等。

## 安装与配置 {#installation-and-setup}

- 执行 `pip install graphsignal` 安装 Python 库。
- 创建免费的 [Graphsignal 账号](https://graphsignal.com)。
- 获取 API 密钥，并将其设置为环境变量 `GRAPHSIGNAL_API_KEY`。

## 追踪和监控 {#tracing-and-monitoring}

Graphsignal 会自动插装链并开始追踪与监控。之后可在 [Graphsignal 仪表板](https://app.graphsignal.com)中查看追踪记录和指标。

提供部署名称以初始化追踪器：

```python
import graphsignal

graphsignal.configure(deployment='my-langchain-app-prod')
```

如果还需要追踪任意函数或代码，可以使用装饰器或上下文管理器：

```python
@graphsignal.trace_function
def handle_request():
    chain.run("some initial text")
```

```python
with graphsignal.start_trace('my-chain'):
    chain.run("some initial text")
```

也可以启用性能分析，记录每条追踪的函数级统计数据。

```python
with graphsignal.start_trace(
        'my-chain', options=graphsignal.TraceOptions(enable_profiling=True)):
    chain.run("some initial text")
```

完整的配置说明见[快速入门](https://graphsignal.com/docs/guides/quick-start/)。
