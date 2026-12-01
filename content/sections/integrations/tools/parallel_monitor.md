---
title: "Parallel Monitor integration"
titleZh: "Parallel Monitor 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/parallel_monitor"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ParallelMonitor 类型。"
integration:
  name: Parallel Monitor
  pypi: langchain-parallel
---

# Parallel Monitor 集成


> [Parallel](https://platform.parallel.ai/) 是一个面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

`ParallelMonitor` 调用 Parallel 的 [Monitor API](https://docs.parallel.ai/monitor-api/monitor-quickstart)，按固定间隔（1 小时至 30 天）重复执行查询。出现相关新内容时，可通过 Webhook 或轮询获取通知。适用于持续收集竞品动态、追踪监管变化或监测话题。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 软件包最新版本 |
| :--- | :--- | :---: | :---: | :---: |
| [`ParallelMonitor`](https://reference.langchain.com/python/langchain-parallel/monitors/ParallelMonitor) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) | ❌ | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI 最新版本" height="100" class="rounded" /></a> |

## 配置 {#setup}

此集成包含在 `langchain-parallel` 软件包中。

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

### 凭据 {#credentials}

前往 [Parallel](https://platform.parallel.ai) 注册并生成 API 密钥，然后设置环境变量 `PARALLEL_API_KEY`：

```python
import getpass
import os

if not os.environ.get("PARALLEL_API_KEY"):
    os.environ["PARALLEL_API_KEY"] = getpass.getpass("Parallel API key:\n")
```

## 实例化 {#instantiation}

```python
from langchain_parallel import ParallelMonitor

client = ParallelMonitor()
```

## 创建监视器 {#create-a-monitor}

`frequency` 采用 `<n><unit>` 格式，单位为 `h`、`d` 或 `w`，对应时长须在 `[1h, 30d]` 范围内，例如 `"1h"`、`"6h"`、`"3d"`、`"1w"` 或 `"2w"`。

```python
from langchain_parallel import MonitorWebhook

monitor = client.create(
    query="Latest peer-reviewed papers on net-energy-gain fusion",
    frequency="1d",
    metadata={"label": "fusion-watch"},
    # Optional: receive new events on a webhook endpoint.
    # webhook=MonitorWebhook(
    #     url="https://example.com/parallel/webhook",
    #     event_types=["monitor.event.detected"],
    # ),
)

print(monitor["monitor_id"], "—", monitor["status"])
```

`event_types` 的有效值为 `monitor.event.detected`、`monitor.execution.completed` 和 `monitor.execution.failed`。省略此字段即接收全部三种事件。

## 获取、列出和删除监视器 {#retrieve-list-delete}

```python
got = client.retrieve(monitor["monitor_id"])

monitors = client.list(limit=20)

deleted = client.delete(monitor["monitor_id"])
```

## 列出事件 {#list-events}

`list_events()` 以 `{"events": [...]}` 的结构返回扁平事件列表。新建的监视器通常在首次按计划执行前没有事件，无论列表是否为空，调用方式都相同。

```python
events = client.list_events(monitor["monitor_id"], lookback_period="7d")
for ev in events.get("events", []):
    print(ev["type"], ev.get("event_date"))
```

若要查看单个事件组：

```python
group = client.get_event_group(monitor["monitor_id"], event_group_id="...")
```

## 模拟事件 {#simulate-an-event}

配置 Webhook 处理程序时，可用 `simulate_event()` 向监视器的 Webhook 发送指定类型的模拟事件，默认类型为 `monitor.event.detected`。

> [!NOTE]
>
> `simulate_event()` 要求监视器已配置 Webhook。请先在调用 `create()` 时传入 `webhook=MonitorWebhook(...)`，否则 API 会返回 `400 — Webhook not configured for this monitor`。


```python
client.simulate_event(monitor["monitor_id"], event_type="monitor.event.detected")
```

## 异步用法 {#async}

每个 CRUD 和事件方法都对应一个以 `a` 开头的异步方法：

```python
monitor = await client.acreate(query="...", frequency="6h")
events = await client.alist_events(monitor["monitor_id"], lookback_period="7d")
await client.adelete(monitor["monitor_id"])
```

## 验证 Webhook 签名 {#webhook-signature-verification}

Webhook 投递使用 Standard Webhooks 方案签名：对 `<webhook-id>.<webhook-timestamp>.<body>` 执行 HMAC-SHA256，结果经过 Base64 编码，采用 `v1,<sig>` 格式，并支持防重放。使用 `verify_webhook` 验证：

```python
from langchain_parallel import verify_webhook

ok = verify_webhook(
    body,
    webhook_id=request.headers["webhook-id"],
    webhook_timestamp=request.headers["webhook-timestamp"],
    webhook_signature=request.headers["webhook-signature"],
    secret=os.environ["PARALLEL_WEBHOOK_SECRET"],
)
```

签名密钥在 Parallel 控制台中按组织的 Webhook 端点配置，不按监视器分别设置。完整的投递约定请参阅 [Webhook 配置](https://docs.parallel.ai/resources/webhook-setup)。

## 响应格式 {#response-format}

`create()` 和 `retrieve()` 返回表示监视器的字典。`list_events()` 返回包含扁平事件列表的对象。

```python
# create() / retrieve()
{
    "monitor_id": "mon_abc",
    "status": "active",
    "query": "...",
    "frequency": "1d",
    "metadata": {...},
    "webhook": {"url": "...", "event_types": [...]},
    "created_at": "2026-04-15T10:30:00Z",
    # ... additional API-side fields
}

# list_events()
{
    "events": [
        {
            "type": "event",            # or "completion" / "error"
            "event_date": "2026-04-15T10:30:00Z",
            "event_group_id": "...",
            # ... event-type-specific fields
        },
    ],
}
```

## API 参考 {#api-reference}

详细说明请参阅 [`ParallelMonitor`](https://reference.langchain.com/python/langchain-parallel/monitors/ParallelMonitor) 的 API 参考或 [Monitor API 指南](https://docs.parallel.ai/monitor-api/monitor-quickstart)。
