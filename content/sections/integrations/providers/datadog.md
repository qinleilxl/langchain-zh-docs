---
title: "Datadog tracing integrations"
titleZh: "Datadog 追踪集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/datadog"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Datadog 追踪。"
---

# Datadog 追踪集成

> [ddtrace](https://github.com/DataDog/dd-trace-py) 是 Datadog 的应用性能监控（APM）库。它提供用于监控 LangChain 应用的集成。

ddtrace 与 LangChain 集成的主要功能：
- 追踪：捕获 LangChain 的请求、参数及提示和补全内容，并帮助可视化 LangChain 的操作。
- 指标：记录 LangChain 请求的延迟、错误、令牌用量和费用（适用于 OpenAI 大语言模型和对话模型）。
- 日志：存储每次 LangChain 操作的提示和补全数据。
- 仪表板：在同一界面集中展示指标、日志和追踪数据，监控 LangChain 请求。
- 监视器：在 LangChain 请求延迟或错误率出现突增时发出警报。

注意：ddtrace 的 LangChain 集成目前支持追踪大语言模型、对话模型、文本嵌入模型、链和向量存储。

## 安装与配置 {#installation-and-setup}

1. 在 Datadog Agent 中启用 APM 和 StatsD，并配置 Datadog API 密钥。例如，在 Docker 中：

```
docker run -d --cgroupns host \
              --pid host \
              -v /var/run/docker.sock:/var/run/docker.sock:ro \
              -v /proc/:/host/proc/:ro \
              -v /sys/fs/cgroup/:/host/sys/fs/cgroup:ro \
              -e DD_API_KEY=<DATADOG_API_KEY> \
              -p 127.0.0.1:8126:8126/tcp \
              -p 127.0.0.1:8125:8125/udp \
              -e DD_DOGSTATSD_NON_LOCAL_TRAFFIC=true \
              -e DD_APM_ENABLED=true \
              gcr.io/datadoghq/agent:latest
```

2. 安装 Datadog APM Python 库。

```shell pip
pip install "ddtrace>=1.17"
```

```shell uv
uv add "ddtrace>=1.17"
```


3. 在运行 LangChain Python 应用的命令前加上 `ddtrace-run`，即可自动启用 LangChain 集成：

```
DD_SERVICE="my-service" DD_ENV="staging" DD_API_KEY=<DATADOG_API_KEY> ddtrace-run python <your-app>.py
```

**注意：** 如果 Agent 使用了非默认主机名或端口，还需要设置 `DD_AGENT_HOST`、`DD_TRACE_AGENT_PORT` 或 `DD_DOGSTATSD_PORT`。

也可以在应用首次导入 `langchain` 之前调用 `patch_all()` 或 `patch(langchain=True)`，以编程方式启用 LangChain 集成。

注意，使用 `ddtrace-run` 或 `patch_all()` 也会启用 `requests` 和 `aiohttp` 集成，追踪发往大语言模型提供商的 HTTP 请求。此外还会启用 `openai` 集成，追踪发往 OpenAI 库的请求。

```python
from ddtrace import config, patch

# Note: be sure to configure the integration before calling `patch()`!
# e.g. config.langchain["logs_enabled"] = True

patch(langchain=True)

# to trace synchronous HTTP requests
# patch(langchain=True, requests=True)

# to trace asynchronous HTTP requests (to the OpenAI library)
# patch(langchain=True, aiohttp=True)

# to include underlying OpenAI spans from the OpenAI integration
# patch(langchain=True, openai=True)
# patch_all()
```

更多进阶用法，请参阅 [APM Python 库文档](https://ddtrace.readthedocs.io/en/stable/installation_quickstart.html)。


## 配置 {#configuration}

所有可用配置选项见 [APM Python 库文档](https://ddtrace.readthedocs.io/en/stable/integrations.html#langchain)。


### 对提示和补全日志进行采样 {#log-prompt--completion-sampling}

要启用提示和补全日志采样，请设置环境变量 `DD_LANGCHAIN_LOGS_ENABLED=1`。默认情况下，10% 的已追踪请求会输出含提示和补全内容的日志。

要调整日志采样率，请参阅 [APM 库文档](https://ddtrace.readthedocs.io/en/stable/integrations.html#langchain)。

**注意：** 用 `ddtrace-run` 运行时，必须指定 `DD_API_KEY` 才能提交日志。


## 故障排查 {#troubleshooting}

如需帮助，请在 [ddtrace 仓库](https://github.com/DataDog/dd-trace-py)提交议题，或联系 [Datadog 支持](https://docs.datadoghq.com/help/)。
