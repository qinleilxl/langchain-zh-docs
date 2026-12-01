---
source: "https://reference.langchain.com/python/langsmith/client/Client/otel_exporter"
title: "otel_exporter"
kind: "attribute"
descriptionZh: "用于导出链路的 OpenTelemetry 导出器。仅启用 OpenTelemetry 且可用时才初始化；否则为 `None`。"
qualifiedName: "langsmith.client.Client.otel_exporter"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1380"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

用于导出链路的 OpenTelemetry 导出器。仅启用 OpenTelemetry 且可用时才初始化；否则为 `None`。

## 签名 {#signature}

```python
otel_exporter: Optional[OTELExporter] = OTELExporter(tracer_provider=otel_tracer_provider)
```

签名中的赋值来自客户端初始化，具体取值由配置决定。
