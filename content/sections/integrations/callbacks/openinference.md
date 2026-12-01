---
title: "OpenInference"
titleZh: "OpenInference 追踪"
source: "https://docs.langchain.com/oss/python/integrations/callbacks/openinference"
status: "translated"
descriptionZh: "使用 OpenInference 插桩追踪 LangChain 和 LangGraph 应用。"
integration:
  name: OpenInference
  pypi: openinference-instrumentation-langchain
---

# OpenInference 追踪

## 概览 {#overview}

用于 LangChain 的 OpenInference 插桩会将 LangChain 和 LangGraph 操作记录为 OpenTelemetry span，并遵循 OpenInference 的语义约定。可以将追踪发送到兼容 OpenTelemetry 的收集器或可观测性后端，包括 Arize AX 和 Arize Phoenix。

该软件包接入 LangChain 各包共享的 `langchain-core`。它支持 LangChain 1.x、LangChain Classic，以及 `langchain-openai`、`langchain-anthropic` 和 `langchain-google-vertexai` 等合作伙伴包。

## 安装 {#installation}

同时安装 OpenInference 插桩包与 LangChain：

```shell
pip install openinference-instrumentation-langchain langchain langchain-openai
```

对于 LangChain Classic 应用，请改为安装 `langchain-classic`：

```shell
pip install openinference-instrumentation-langchain langchain-classic langchain-openai
```

## 与 OpenTelemetry 收集器搭配使用 {#use-with-an-opentelemetry-collector}

安装 OpenTelemetry SDK 和 OTLP 导出器（仅安装插桩包不会同时安装这两项），然后配置追踪器提供器，并在运行应用前为 LangChain 添加插桩：

```shell
pip install opentelemetry-sdk opentelemetry-exporter-otlp
```

```python
from openinference.instrumentation.langchain import LangChainInstrumentor
from opentelemetry import trace as trace_api
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk import trace as trace_sdk
from opentelemetry.sdk.trace.export import SimpleSpanProcessor

endpoint = "http://127.0.0.1:6006/v1/traces"
tracer_provider = trace_sdk.TracerProvider()
trace_api.set_tracer_provider(tracer_provider)
tracer_provider.add_span_processor(SimpleSpanProcessor(OTLPSpanExporter(endpoint)))

LangChainInstrumentor().instrument()
```

插桩会为 LangChain 的运行记录 span，并通过已配置的追踪器提供器将它们导出。

## 与 Arize AX 搭配使用 {#use-with-arize-ax}

Arize AX 可通过 OpenTelemetry 接收 OpenInference 插桩产生的追踪。请同时安装 `arize-otel` 与插桩包：

```shell
pip install arize-otel openinference-instrumentation-langchain langchain langchain-openai
```

注册一个 Arize AX 追踪器提供器，再将其传给 LangChain 插桩器：

```python
import os

from arize.otel import register
from openinference.instrumentation.langchain import LangChainInstrumentor

tracer_provider = register(
    space_id=os.environ["ARIZE_SPACE_ID"],
    api_key=os.environ["ARIZE_API_KEY"],
    project_name=os.environ["ARIZE_PROJECT_NAME"],
)

LangChainInstrumentor().instrument(tracer_provider=tracer_provider)
```

## 参考资源 {#resources}

- [OpenInference 的 LangChain 插桩代码库](https://github.com/Arize-ai/openinference/tree/main/python/instrumentation/openinference-instrumentation-langchain)
- [Arize AX 的 LangChain 追踪指南](https://arize.com/docs/ax/integrations/python-agent-frameworks/langchain/langchain-tracing)
- [自定义 OpenInference span](https://github.com/Arize-ai/openinference/tree/main/python/openinference-instrumentation#customizing-spans)
