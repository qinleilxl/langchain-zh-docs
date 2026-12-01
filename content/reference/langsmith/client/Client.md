---
source: "https://reference.langchain.com/python/langsmith/client/Client"
title: "Client"
kind: "class"
descriptionZh: "用于与 LangSmith API 交互的客户端类。"
qualifiedName: "langsmith.client.Client"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L946"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

用于与 LangSmith API 交互的客户端类。

可从 `langsmith` 或 [`langsmith.client`](https://reference.langchain.com/python/langsmith/client) 导入。此类是同步客户端；`runs`、`datasets` 等新资源属性提供异步接口，具体返回类型见各属性页。

## 签名 {#signature}

```python
Client(
    self,
    api_url: Optional[str] = None,
    *,
    api_key: Optional[str] = None,
    retry_config: Optional[Retry] = None,
    timeout_ms: Optional[Union[int, tuple[int, int]]] = None,
    web_url: Optional[str] = None,
    session: Optional[requests.Session] = None,
    auto_batch_tracing: bool = True,
    anonymizer: Optional[Callable[[dict], dict]] = None,
    hide_inputs: Optional[Union[Callable[[dict], dict], bool]] = None,
    hide_outputs: Optional[Union[Callable[[dict], dict], bool]] = None,
    hide_metadata: Optional[Union[Callable[[dict], dict], bool]] = None,
    omit_traced_runtime_info: bool = False,
    process_buffered_run_ops: Optional[Callable[[Sequence[dict]], Sequence[dict]]] = None,
    run_ops_buffer_size: Optional[int] = None,
    run_ops_buffer_timeout_ms: Optional[float] = None,
    info: Optional[Union[dict, ls_schemas.LangSmithInfo]] = None,
    api_urls: Optional[dict[str, str]] = None,
    otel_tracer_provider: Optional[TracerProvider] = None,
    tracing_mode: Optional[TracingMode] = None,
    otel_enabled: Optional[bool] = None,
    tracing_sampling_rate: Optional[float] = None,
    workspace_id: Optional[str] = None,
    profile: Optional[str] = None,
    profile_config_path: Optional[str] = None,
    prefer_profile_auth: bool = False,
    max_batch_size_bytes: Optional[int] = None,
    headers: Optional[dict[str, str]] = None,
    tracing_error_callback: Optional[Callable[[Exception], None]] = None,
    disable_prompt_cache: bool = False,
    cache: Optional[Union[bool, PromptCache]] = None,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="api_url"></span>`api_url` | `Optional[str]` | 否 | LangSmith API 的 URL。默认从 `LANGCHAIN_ENDPOINT` 环境变量读取；没有设置时使用 `https://api.smith.langchain.com`。 默认值：`None`。 |
| <span id="api_key"></span>`api_key` | `Optional[str]` | 否 | LangSmith API 的密钥。默认从 `LANGCHAIN_API_KEY` 环境变量读取。 默认值：`None`。 |
| <span id="retry_config"></span>`retry_config` | `Optional[Retry]` | 否 | 传给 `HTTPAdapter` 的重试配置。 默认值：`None`。 |
| <span id="timeout_ms"></span>`timeout_ms` | `Optional[Union[int, tuple[int, int]]]` | 否 | `HTTPAdapter` 的超时时间，以毫秒为单位。可传入一个整数，也可以传入 `(连接超时, 读取超时)` 二元组，分别设定两者。 默认值：`None`。 |
| <span id="web_url"></span>`web_url` | `Optional[str]` | 否 | LangSmith 网页应用的 URL。默认由 `ENDPOINT` 自动推断。 默认值：`None`。 |
| <span id="session"></span>`session` | `Optional[requests.Session]` | 否 | 用于发送请求的会话。若为 `None`，会新建会话。v2 端点使用基于 `httpx` 的客户端，不能共用这一会话对象，但会沿用其标头、Cookie、`verify`、`cert`、代理和 `trust_env` 设置，不会沿用自定义挂载的 `HTTPAdapter`、`session.auth` 或 `session.hooks`。 默认值：`None`。 |
| <span id="auto_batch_tracing"></span>`auto_batch_tracing` | `bool` | 否 | 是否自动对链路追踪数据分批发送。 默认值：`True`。 |
| <span id="anonymizer"></span>`anonymizer` | `Optional[Callable[[dict], dict]]` | 否 | 在发送给 API 之前，遮盖序列化后的运行输入、输出、元数据和错误的函数。 默认值：`None`。 |
| <span id="hide_inputs"></span>`hide_inputs` | `Optional[Union[Callable[[dict], dict], bool]]` | 否 | 是否隐藏此客户端记录的运行输入。设为 `True` 会隐藏全部输入；传入函数时，创建运行记录时会用该函数处理每次运行的输入。 默认值：`None`。 |
| <span id="hide_outputs"></span>`hide_outputs` | `Optional[Union[Callable[[dict], dict], bool]]` | 否 | 是否隐藏此客户端记录的运行输出。设为 `True` 会隐藏全部输出；传入函数时，创建运行记录时会用该函数处理每次运行的输出。 默认值：`None`。 |
| <span id="hide_metadata"></span>`hide_metadata` | `Optional[Union[Callable[[dict], dict], bool]]` | 否 | 是否隐藏此客户端记录的运行元数据。设为 `True` 会隐藏全部元数据；传入函数时，创建运行记录时会用该函数处理每次运行的元数据。 默认值：`None`。 |
| <span id="omit_traced_runtime_info"></span>`omit_traced_runtime_info` | `bool` | 否 | 为 `True` 时，SDK 版本、平台和 Python 版本等运行时信息不会写入运行记录的 `extra.runtime` 字段。 默认值：`False`。 |
| <span id="process_buffered_run_ops"></span>`process_buffered_run_ops` | `Optional[Callable[[Sequence[dict]], Sequence[dict]]]` | 否 | 在运行操作转换为 multipart 格式并压缩前，用此函数修改缓冲区中原始的运行字典。适合高吞吐量追踪，尤其是发送前需要调用受速率限制的 API，或执行耗时操作时。缓冲区仅在达到 `run_ops_buffer_size`，或超过 `run_ops_buffer_timeout_ms` 后加入新的运行时才会自动发送。其他情况下需要手动调用 `client.flush()`；请在退出前调用。 默认值：`None`。 |
| <span id="run_ops_buffer_size"></span>`run_ops_buffer_size` | `Optional[int]` | 否 | 缓冲区中最多可积累的运行操作数。达到上限时，先调用 `process_buffered_run_ops`，再发送给 API。提供该回调时必须同时设置此参数。 默认值：`None`。 |
| <span id="run_ops_buffer_timeout_ms"></span>`run_ops_buffer_timeout_ms` | `Optional[float]` | 否 | 新运行加入缓冲区时，触发发送前的最长等待时间，以毫秒为单位。未指定时使用 5000 毫秒。仅在设置 `process_buffered_run_ops` 时生效。 默认值：`None`。 |
| <span id="info"></span>`info` | `Optional[Union[dict, ls_schemas.LangSmithInfo]]` | 否 | LangSmith API 的信息。未提供时从 API 获取。 默认值：`None`。 |
| <span id="api_urls"></span>`api_urls` | `Optional[dict[str, str]]` | 否 | 写入端点 URL 到各自 API 密钥的字典，适用于多租户场景。读取操作只访问首个 URL。只有运行记录的写入（`POST` 和 `PATCH`）会发往所有 URL；反馈、会话、数据集、样例、标注队列和评估结果仍只写入首个 URL。 默认值：`None`。 |
| <span id="otel_tracer_provider"></span>`otel_tracer_provider` | `Optional[TracerProvider]` | 否 | 用于 OpenTelemetry 集成的可选追踪提供器。未提供时，会使用专为 LangSmith 配置的追踪提供器。 默认值：`None`。 |
| <span id="tracing_mode"></span>`tracing_mode` | `Optional[TracingMode]` | 否 | 链路发送到哪里：`"langsmith"` 只发送到 LangSmith；`"otel"` 仅通过 OpenTelemetry 导出；`"hybrid"` 两者均发送。未指定时先读取 `LANGSMITH_TRACING_MODE`，再看旧版 `OTEL_ENABLED` / `OTEL_ONLY` 环境变量，最后默认使用 `"langsmith"`。 默认值：`None`。 |
| <span id="otel_enabled"></span>`otel_enabled` | `Optional[bool]` | 否 | **已弃用。** 请改用 `tracing_mode`。当值为 `True` 时，相当于 `tracing_mode="hybrid"`；若已设置 `OTEL_ONLY`，则相当于 `"otel"`。该参数将在下一个次版本移除。 默认值：`None`。 |
| <span id="tracing_sampling_rate"></span>`tracing_sampling_rate` | `Optional[float]` | 否 | 链路追踪采样率。提供此值时，覆盖 `LANGCHAIN_TRACING_SAMPLING_RATE` 环境变量。值应为 0 到 1 的浮点数：1 表示全部追踪，0 表示不追踪。 默认值：`None`。 |
| <span id="workspace_id"></span>`workspace_id` | `Optional[str]` | 否 | 工作区 ID。使用组织级 API 密钥时必须提供。 默认值：`None`。 |
| <span id="profile"></span>`profile` | `Optional[str]` | 否 | 使用的 CLI 登录配置名称；设定后替代 `LANGSMITH_PROFILE`。 默认值：`None`。 |
| <span id="profile_config_path"></span>`profile_config_path` | `Optional[str]` | 否 | 使用的 CLI 配置文件路径；设定后替代 `LANGSMITH_CONFIG_FILE`。 默认值：`None`。 |
| <span id="prefer_profile_auth"></span>`prefer_profile_auth` | `bool` | 否 | 配置中有凭据时，优先使用其中的凭据、端点和工作区，而不是环境变量的值。显式传入的参数始终优先。 默认值：`False`。 |
| <span id="max_batch_size_bytes"></span>`max_batch_size_bytes` | `Optional[int]` | 否 | 每批运行记录的最大字节数。未提供时使用服务端设定。 默认值：`None`。 |
| <span id="headers"></span>`headers` | `Optional[dict[str, str]]` | 否 | 附加到所有请求的 HTTP 标头。这些标头会与默认的 `User-Agent`、`Accept`、`x-api-key` 等合并，但不能覆盖必需的默认标头。 默认值：`None`。 |
| <span id="tracing_error_callback"></span>`tracing_error_callback` | `Optional[Callable[[Exception], None]]` | 否 | 发生链路追踪异常时调用的可选回调。 默认值：`None`。 |
| <span id="disable_prompt_cache"></span>`disable_prompt_cache` | `bool` | 否 | 是否禁用此客户端的提示词缓存。默认启用全局单例缓存。设为 `True` 只对当前实例禁用缓存。使用 `configure_global_prompt_cache()` 调整全局缓存，示例见下方。 默认值：`False`。 |
| <span id="cache"></span>`cache` | `Optional[Union[bool, PromptCache]]` | 否 | **已弃用。** 请使用 `configure_global_prompt_cache()` 配置缓存，或使用 `disable_prompt_cache=True` 禁用缓存。`True` 启用全局单例缓存（默认行为），`False` 禁用缓存，`Cache(...)` 或 `PromptCache(...)` 使用自定义缓存。 默认值：`None`。 |

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    api_url: Optional[str] = None,
    *,
    api_key: Optional[str] = None,
    retry_config: Optional[Retry] = None,
    timeout_ms: Optional[Union[int, tuple[int, int]]] = None,
    web_url: Optional[str] = None,
    session: Optional[requests.Session] = None,
    auto_batch_tracing: bool = True,
    anonymizer: Optional[Callable[[dict], dict]] = None,
    hide_inputs: Optional[Union[Callable[[dict], dict], bool]] = None,
    hide_outputs: Optional[Union[Callable[[dict], dict], bool]] = None,
    hide_metadata: Optional[Union[Callable[[dict], dict], bool]] = None,
    omit_traced_runtime_info: bool = False,
    process_buffered_run_ops: Optional[Callable[[Sequence[dict]], Sequence[dict]]] = None,
    run_ops_buffer_size: Optional[int] = None,
    run_ops_buffer_timeout_ms: Optional[float] = None,
    info: Optional[Union[dict, ls_schemas.LangSmithInfo]] = None,
    api_urls: Optional[dict[str, str]] = None,
    otel_tracer_provider: Optional[TracerProvider] = None,
    tracing_mode: Optional[TracingMode] = None,
    otel_enabled: Optional[bool] = None,
    tracing_sampling_rate: Optional[float] = None,
    workspace_id: Optional[str] = None,
    profile: Optional[str] = None,
    profile_config_path: Optional[str] = None,
    prefer_profile_auth: bool = False,
    max_batch_size_bytes: Optional[int] = None,
    headers: Optional[dict[str, str]] = None,
    tracing_error_callback: Optional[Callable[[Exception], None]] = None,
    disable_prompt_cache: bool = False,
    cache: Optional[Union[bool, PromptCache]] = None,
) -> None
```

构造函数参数的说明参见[参数表](#parameters)。

## 缓存配置示例 {#examples}

**配置全局缓存或为当前实例禁用缓存**

```python
from langsmith import Client, configure_global_prompt_cache

# Use default global cache
client = Client()

# Disable caching for this client
client_no_cache = Client(disable_prompt_cache=True)

# Configure global cache settings
configure_global_prompt_cache(max_size=200, ttl_seconds=7200)
```

**从旧版 `cache` 参数迁移**

```python
from langsmith import Client, Cache, configure_global_prompt_cache

# Old API (deprecated but still supported)
client = Client(cache=True)  # Use global cache
client = Client(cache=False)  # Disable cache

# Use custom cache instance
my_cache = Cache(max_size=100, ttl_seconds=3600)
client = Client(cache=my_cache)

# New API (recommended)
client = Client()  # Use global cache (default)

# Configure global cache for all clients
configure_global_prompt_cache(max_size=200, ttl_seconds=7200)

# Or disable for a specific client
client = Client(disable_prompt_cache=True)
```

## 属性 {#attributes}

- <span id="member-tracing_sample_rate-0"></span>[`tracing_sample_rate`](https://reference.langchain.com/python/langsmith/client/Client/tracing_sample_rate)：链路追踪采样率。取值范围为 0 到 1；1 表示记录所有链路，0 表示不记录。未配置采样时为 `None`。
- <span id="member-api_url-1"></span>[`api_url`](https://reference.langchain.com/python/langsmith/client/Client/api_url)：此客户端用于访问 LangSmith API 的基准 URL。若配置多个写入端点，首个端点用于读取。
- <span id="member-api_key-2"></span>[`api_key`](https://reference.langchain.com/python/langsmith/client/Client/api_key)：返回用于身份验证的 API 密钥。
- <span id="member-retry_config-3"></span>[`retry_config`](https://reference.langchain.com/python/langsmith/client/Client/retry_config)：此客户端的 HTTP 重试配置。未传入 `retry_config` 时，采用 SDK 的默认重试配置。
- <span id="member-timeout_ms-4"></span>[`timeout_ms`](https://reference.langchain.com/python/langsmith/client/Client/timeout_ms)：连接超时与读取超时，单位为毫秒。传入单个整数时，两者使用相同值。默认分别为 10,000 和 60,000 毫秒。
- <span id="member-session-5"></span>[`session`](https://reference.langchain.com/python/langsmith/client/Client/session)：客户端用于发起 HTTP 请求的 `requests.Session` 实例。
- <span id="member-compressed_traces-6"></span>[`compressed_traces`](https://reference.langchain.com/python/langsmith/client/Client/compressed_traces)：压缩链路的缓冲对象。未初始化压缩处理时为 `None`。
- <span id="member-otel_exporter-7"></span>[`otel_exporter`](https://reference.langchain.com/python/langsmith/client/Client/otel_exporter)：用于导出链路的 OpenTelemetry 导出器。仅启用 OpenTelemetry 且可用时才初始化；否则为 `None`。
- <span id="member-tracing_queue-8"></span>[`tracing_queue`](https://reference.langchain.com/python/langsmith/client/Client/tracing_queue)：存放待后台发送的链路操作的优先队列。未启用自动批处理时为 `None`。
- <span id="member-runs-9"></span>[`runs`](https://reference.langchain.com/python/langsmith/client/Client/runs)：访问 LangSmith 的运行记录资源。
- <span id="member-evaluators-10"></span>[`evaluators`](https://reference.langchain.com/python/langsmith/client/Client/evaluators)：访问 LangSmith 的在线评估器资源。
- <span id="member-sandboxes-11"></span>[`sandboxes`](https://reference.langchain.com/python/langsmith/client/Client/sandboxes)：访问沙箱资源，包括注册表、快照和沙箱实例。
- <span id="member-datasets-12"></span>[`datasets`](https://reference.langchain.com/python/langsmith/client/Client/datasets)：访问 v2 数据集资源，包括 `experiment_runs`。
- <span id="member-annotation_queues-13"></span>[`annotation_queues`](https://reference.langchain.com/python/langsmith/client/Client/annotation_queues)：访问标注队列资源，包括运行记录和条目。
- <span id="member-threads-14"></span>[`threads`](https://reference.langchain.com/python/langsmith/client/Client/threads)：访问线程资源，包括 `query`、`stats` 和 `list_traces`。
- <span id="member-traces-15"></span>[`traces`](https://reference.langchain.com/python/langsmith/client/Client/traces)：访问链路资源，包括 `query` 和 `list_runs`。
- <span id="member-sessions-16"></span>[`sessions`](https://reference.langchain.com/python/langsmith/client/Client/sessions)：访问会话资源，用于将地址解析为其对应的项目。
- <span id="member-agents-17"></span>[`agents`](https://reference.langchain.com/python/langsmith/client/Client/agents)：管理工作区注册表中的智能体及其链路追踪目的地。
- <span id="member-public-18"></span>[`public`](https://reference.langchain.com/python/langsmith/client/Client/public)：访问公开共享的运行记录资源。
- <span id="member-workspace_id-19"></span>[`workspace_id`](https://reference.langchain.com/python/langsmith/client/Client/workspace_id)：返回用于 API 请求的工作区 ID。
- <span id="member-headers-20"></span>[`headers`](https://reference.langchain.com/python/langsmith/client/Client/headers)：返回用于 API 请求的自定义 HTTP 标头。
- <span id="member-info-21"></span>[`info`](https://reference.langchain.com/python/langsmith/client/Client/info)：获取 LangSmith API 的信息。
- <span id="member-tracing_mode-22"></span>[`tracing_mode`](https://reference.langchain.com/python/langsmith/client/Client/tracing_mode)：此客户端实例使用的链路追踪模式。

## 方法 {#methods}

### 客户端配置与资源 {#methods-config}

- <span id="member-request_with_retries-0"></span>[`request_with_retries()`](https://reference.langchain.com/python/langsmith/client/Client/request_with_retries)
- <span id="member-cleanup-97"></span>[`cleanup()`](https://reference.langchain.com/python/langsmith/client/Client/cleanup)
- <span id="member-close-98"></span>[`close()`](https://reference.langchain.com/python/langsmith/client/Client/close)

### 运行、线程与共享 {#methods-runs}

- <span id="member-create_run-3"></span>[`create_run()`](https://reference.langchain.com/python/langsmith/client/Client/create_run)
- <span id="member-batch_ingest_runs-4"></span>[`batch_ingest_runs()`](https://reference.langchain.com/python/langsmith/client/Client/batch_ingest_runs)
- <span id="member-multipart_ingest-5"></span>[`multipart_ingest()`](https://reference.langchain.com/python/langsmith/client/Client/multipart_ingest)
- <span id="member-update_run-6"></span>[`update_run()`](https://reference.langchain.com/python/langsmith/client/Client/update_run)
- <span id="member-flush_compressed_traces-7"></span>[`flush_compressed_traces()`](https://reference.langchain.com/python/langsmith/client/Client/flush_compressed_traces)
- <span id="member-flush-8"></span>[`flush()`](https://reference.langchain.com/python/langsmith/client/Client/flush)
- <span id="member-read_run-105"></span>[`read_run()`](https://reference.langchain.com/python/langsmith/client/Client/read_run)
- <span id="member-read_thread-106"></span>[`read_thread()`](https://reference.langchain.com/python/langsmith/client/Client/read_thread)
- <span id="member-list_runs-107"></span>[`list_runs()`](https://reference.langchain.com/python/langsmith/client/Client/list_runs)
- <span id="member-list_threads-108"></span>[`list_threads()`](https://reference.langchain.com/python/langsmith/client/Client/list_threads)
- <span id="member-get_run_stats-9"></span>[`get_run_stats()`](https://reference.langchain.com/python/langsmith/client/Client/get_run_stats)
- <span id="member-get_run_url-109"></span>[`get_run_url()`](https://reference.langchain.com/python/langsmith/client/Client/get_run_url)
- <span id="member-share_run-110"></span>[`share_run()`](https://reference.langchain.com/python/langsmith/client/Client/share_run)
- <span id="member-unshare_run-111"></span>[`unshare_run()`](https://reference.langchain.com/python/langsmith/client/Client/unshare_run)
- <span id="member-read_run_shared_link-112"></span>[`read_run_shared_link()`](https://reference.langchain.com/python/langsmith/client/Client/read_run_shared_link)
- <span id="member-run_is_shared-10"></span>[`run_is_shared()`](https://reference.langchain.com/python/langsmith/client/Client/run_is_shared)
- <span id="member-read_shared_run-113"></span>[`read_shared_run()`](https://reference.langchain.com/python/langsmith/client/Client/read_shared_run)
- <span id="member-list_shared_runs-114"></span>[`list_shared_runs()`](https://reference.langchain.com/python/langsmith/client/Client/list_shared_runs)

### 项目 {#methods-projects}

- <span id="member-create_project-17"></span>[`create_project()`](https://reference.langchain.com/python/langsmith/client/Client/create_project)
- <span id="member-update_project-18"></span>[`update_project()`](https://reference.langchain.com/python/langsmith/client/Client/update_project)
- <span id="member-read_project-19"></span>[`read_project()`](https://reference.langchain.com/python/langsmith/client/Client/read_project)
- <span id="member-aread_project-20"></span>[`aread_project()`](https://reference.langchain.com/python/langsmith/client/Client/aread_project)
- <span id="member-has_project-21"></span>[`has_project()`](https://reference.langchain.com/python/langsmith/client/Client/has_project)
- <span id="member-get_test_results-22"></span>[`get_test_results()`](https://reference.langchain.com/python/langsmith/client/Client/get_test_results)
- <span id="member-list_projects-23"></span>[`list_projects()`](https://reference.langchain.com/python/langsmith/client/Client/list_projects)
- <span id="member-delete_project-24"></span>[`delete_project()`](https://reference.langchain.com/python/langsmith/client/Client/delete_project)

### 数据集与版本 {#methods-datasets}

- <span id="member-upload_dataframe-1"></span>[`upload_dataframe()`](https://reference.langchain.com/python/langsmith/client/Client/upload_dataframe)
- <span id="member-upload_csv-2"></span>[`upload_csv()`](https://reference.langchain.com/python/langsmith/client/Client/upload_csv)
- <span id="member-read_dataset_shared_schema-11"></span>[`read_dataset_shared_schema()`](https://reference.langchain.com/python/langsmith/client/Client/read_dataset_shared_schema)
- <span id="member-share_dataset-12"></span>[`share_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/share_dataset)
- <span id="member-unshare_dataset-13"></span>[`unshare_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/unshare_dataset)
- <span id="member-read_shared_dataset-14"></span>[`read_shared_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/read_shared_dataset)
- <span id="member-list_shared_examples-15"></span>[`list_shared_examples()`](https://reference.langchain.com/python/langsmith/client/Client/list_shared_examples)
- <span id="member-list_shared_projects-16"></span>[`list_shared_projects()`](https://reference.langchain.com/python/langsmith/client/Client/list_shared_projects)
- <span id="member-create_dataset-25"></span>[`create_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/create_dataset)
- <span id="member-has_dataset-26"></span>[`has_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/has_dataset)
- <span id="member-read_dataset-27"></span>[`read_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/read_dataset)
- <span id="member-diff_dataset_versions-28"></span>[`diff_dataset_versions()`](https://reference.langchain.com/python/langsmith/client/Client/diff_dataset_versions)
- <span id="member-read_dataset_openai_finetuning-29"></span>[`read_dataset_openai_finetuning()`](https://reference.langchain.com/python/langsmith/client/Client/read_dataset_openai_finetuning)
- <span id="member-list_datasets-30"></span>[`list_datasets()`](https://reference.langchain.com/python/langsmith/client/Client/list_datasets)
- <span id="member-delete_dataset-31"></span>[`delete_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/delete_dataset)
- <span id="member-update_dataset_tag-32"></span>[`update_dataset_tag()`](https://reference.langchain.com/python/langsmith/client/Client/update_dataset_tag)
- <span id="member-list_dataset_versions-33"></span>[`list_dataset_versions()`](https://reference.langchain.com/python/langsmith/client/Client/list_dataset_versions)
- <span id="member-read_dataset_version-34"></span>[`read_dataset_version()`](https://reference.langchain.com/python/langsmith/client/Client/read_dataset_version)
- <span id="member-clone_public_dataset-35"></span>[`clone_public_dataset()`](https://reference.langchain.com/python/langsmith/client/Client/clone_public_dataset)
- <span id="member-list_dataset_splits-50"></span>[`list_dataset_splits()`](https://reference.langchain.com/python/langsmith/client/Client/list_dataset_splits)
- <span id="member-update_dataset_splits-51"></span>[`update_dataset_splits()`](https://reference.langchain.com/python/langsmith/client/Client/update_dataset_splits)

### 数据集样例 {#methods-examples}

- <span id="member-create_llm_example-36"></span>[`create_llm_example()`](https://reference.langchain.com/python/langsmith/client/Client/create_llm_example)
- <span id="member-create_chat_example-37"></span>[`create_chat_example()`](https://reference.langchain.com/python/langsmith/client/Client/create_chat_example)
- <span id="member-create_example_from_run-38"></span>[`create_example_from_run()`](https://reference.langchain.com/python/langsmith/client/Client/create_example_from_run)
- <span id="member-update_examples_multipart-39"></span>[`update_examples_multipart()`](https://reference.langchain.com/python/langsmith/client/Client/update_examples_multipart)
- <span id="member-upload_examples_multipart-40"></span>[`upload_examples_multipart()`](https://reference.langchain.com/python/langsmith/client/Client/upload_examples_multipart)
- <span id="member-upsert_examples_multipart-41"></span>[`upsert_examples_multipart()`](https://reference.langchain.com/python/langsmith/client/Client/upsert_examples_multipart)
- <span id="member-create_examples-42"></span>[`create_examples()`](https://reference.langchain.com/python/langsmith/client/Client/create_examples)
- <span id="member-create_example-43"></span>[`create_example()`](https://reference.langchain.com/python/langsmith/client/Client/create_example)
- <span id="member-read_example-44"></span>[`read_example()`](https://reference.langchain.com/python/langsmith/client/Client/read_example)
- <span id="member-list_examples-45"></span>[`list_examples()`](https://reference.langchain.com/python/langsmith/client/Client/list_examples)
- <span id="member-update_example-46"></span>[`update_example()`](https://reference.langchain.com/python/langsmith/client/Client/update_example)
- <span id="member-update_examples-47"></span>[`update_examples()`](https://reference.langchain.com/python/langsmith/client/Client/update_examples)
- <span id="member-delete_example-48"></span>[`delete_example()`](https://reference.langchain.com/python/langsmith/client/Client/delete_example)
- <span id="member-delete_examples-49"></span>[`delete_examples()`](https://reference.langchain.com/python/langsmith/client/Client/delete_examples)

### 其他方法 {#methods-other}

- <span id="member-evaluate_run-115"></span>[`evaluate_run()`](https://reference.langchain.com/python/langsmith/client/Client/evaluate_run)
- <span id="member-aevaluate_run-116"></span>[`aevaluate_run()`](https://reference.langchain.com/python/langsmith/client/Client/aevaluate_run)
- <span id="member-create_feedback-52"></span>[`create_feedback()`](https://reference.langchain.com/python/langsmith/client/Client/create_feedback)
- <span id="member-update_feedback-53"></span>[`update_feedback()`](https://reference.langchain.com/python/langsmith/client/Client/update_feedback)
- <span id="member-read_feedback-54"></span>[`read_feedback()`](https://reference.langchain.com/python/langsmith/client/Client/read_feedback)
- <span id="member-list_feedback-55"></span>[`list_feedback()`](https://reference.langchain.com/python/langsmith/client/Client/list_feedback)
- <span id="member-delete_feedback-56"></span>[`delete_feedback()`](https://reference.langchain.com/python/langsmith/client/Client/delete_feedback)
- <span id="member-create_feedback_from_token-57"></span>[`create_feedback_from_token()`](https://reference.langchain.com/python/langsmith/client/Client/create_feedback_from_token)
- <span id="member-create_presigned_feedback_token-58"></span>[`create_presigned_feedback_token()`](https://reference.langchain.com/python/langsmith/client/Client/create_presigned_feedback_token)
- <span id="member-create_presigned_feedback_tokens-59"></span>[`create_presigned_feedback_tokens()`](https://reference.langchain.com/python/langsmith/client/Client/create_presigned_feedback_tokens)
- <span id="member-list_presigned_feedback_tokens-60"></span>[`list_presigned_feedback_tokens()`](https://reference.langchain.com/python/langsmith/client/Client/list_presigned_feedback_tokens)
- <span id="member-list_feedback_formulas-117"></span>[`list_feedback_formulas()`](https://reference.langchain.com/python/langsmith/client/Client/list_feedback_formulas)
- <span id="member-get_feedback_formula_by_id-118"></span>[`get_feedback_formula_by_id()`](https://reference.langchain.com/python/langsmith/client/Client/get_feedback_formula_by_id)
- <span id="member-create_feedback_formula-119"></span>[`create_feedback_formula()`](https://reference.langchain.com/python/langsmith/client/Client/create_feedback_formula)
- <span id="member-update_feedback_formula-120"></span>[`update_feedback_formula()`](https://reference.langchain.com/python/langsmith/client/Client/update_feedback_formula)
- <span id="member-delete_feedback_formula-121"></span>[`delete_feedback_formula()`](https://reference.langchain.com/python/langsmith/client/Client/delete_feedback_formula)
- <span id="member-create_feedback_config-61"></span>[`create_feedback_config()`](https://reference.langchain.com/python/langsmith/client/Client/create_feedback_config)
- <span id="member-list_feedback_configs-62"></span>[`list_feedback_configs()`](https://reference.langchain.com/python/langsmith/client/Client/list_feedback_configs)
- <span id="member-update_feedback_config-63"></span>[`update_feedback_config()`](https://reference.langchain.com/python/langsmith/client/Client/update_feedback_config)
- <span id="member-delete_feedback_config-64"></span>[`delete_feedback_config()`](https://reference.langchain.com/python/langsmith/client/Client/delete_feedback_config)
- <span id="member-list_annotation_queues-65"></span>[`list_annotation_queues()`](https://reference.langchain.com/python/langsmith/client/Client/list_annotation_queues)
- <span id="member-create_annotation_queue-66"></span>[`create_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/create_annotation_queue)
- <span id="member-read_annotation_queue-67"></span>[`read_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/read_annotation_queue)
- <span id="member-update_annotation_queue-68"></span>[`update_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/update_annotation_queue)
- <span id="member-delete_annotation_queue-69"></span>[`delete_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/delete_annotation_queue)
- <span id="member-add_runs_to_annotation_queue-70"></span>[`add_runs_to_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/add_runs_to_annotation_queue)
- <span id="member-delete_run_from_annotation_queue-71"></span>[`delete_run_from_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/delete_run_from_annotation_queue)
- <span id="member-get_run_from_annotation_queue-72"></span>[`get_run_from_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/get_run_from_annotation_queue)
- <span id="member-list_runs_from_annotation_queue-73"></span>[`list_runs_from_annotation_queue()`](https://reference.langchain.com/python/langsmith/client/Client/list_runs_from_annotation_queue)
- <span id="member-create_comparative_experiment-74"></span>[`create_comparative_experiment()`](https://reference.langchain.com/python/langsmith/client/Client/create_comparative_experiment)
- <span id="member-like_prompt-75"></span>[`like_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/like_prompt)
- <span id="member-unlike_prompt-76"></span>[`unlike_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/unlike_prompt)
- <span id="member-list_prompts-77"></span>[`list_prompts()`](https://reference.langchain.com/python/langsmith/client/Client/list_prompts)
- <span id="member-get_prompt-78"></span>[`get_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/get_prompt)
- <span id="member-create_prompt-79"></span>[`create_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/create_prompt)
- <span id="member-create_commit-80"></span>[`create_commit()`](https://reference.langchain.com/python/langsmith/client/Client/create_commit)
- <span id="member-update_prompt-81"></span>[`update_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/update_prompt)
- <span id="member-delete_prompt-82"></span>[`delete_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/delete_prompt)
- <span id="member-pull_prompt_commit-83"></span>[`pull_prompt_commit()`](https://reference.langchain.com/python/langsmith/client/Client/pull_prompt_commit)
- <span id="member-list_prompt_commits-84"></span>[`list_prompt_commits()`](https://reference.langchain.com/python/langsmith/client/Client/list_prompt_commits)
- <span id="member-pull_prompt-85"></span>[`pull_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/pull_prompt)
- <span id="member-push_prompt-86"></span>[`push_prompt()`](https://reference.langchain.com/python/langsmith/client/Client/push_prompt)
- <span id="member-pull_agent-87"></span>[`pull_agent()`](https://reference.langchain.com/python/langsmith/client/Client/pull_agent)
- <span id="member-push_agent-88"></span>[`push_agent()`](https://reference.langchain.com/python/langsmith/client/Client/push_agent)
- <span id="member-pull_skill-89"></span>[`pull_skill()`](https://reference.langchain.com/python/langsmith/client/Client/pull_skill)
- <span id="member-push_skill-90"></span>[`push_skill()`](https://reference.langchain.com/python/langsmith/client/Client/push_skill)
- <span id="member-delete_agent-91"></span>[`delete_agent()`](https://reference.langchain.com/python/langsmith/client/Client/delete_agent)
- <span id="member-delete_skill-92"></span>[`delete_skill()`](https://reference.langchain.com/python/langsmith/client/Client/delete_skill)
- <span id="member-agent_exists-93"></span>[`agent_exists()`](https://reference.langchain.com/python/langsmith/client/Client/agent_exists)
- <span id="member-skill_exists-94"></span>[`skill_exists()`](https://reference.langchain.com/python/langsmith/client/Client/skill_exists)
- <span id="member-list_agents-95"></span>[`list_agents()`](https://reference.langchain.com/python/langsmith/client/Client/list_agents)
- <span id="member-list_skills-96"></span>[`list_skills()`](https://reference.langchain.com/python/langsmith/client/Client/list_skills)
- <span id="member-evaluate-99"></span>[`evaluate()`](https://reference.langchain.com/python/langsmith/client/Client/evaluate)
- <span id="member-aevaluate-100"></span>[`aevaluate()`](https://reference.langchain.com/python/langsmith/client/Client/aevaluate)
- <span id="member-get_experiment_results-122"></span>[`get_experiment_results()`](https://reference.langchain.com/python/langsmith/client/Client/get_experiment_results)
- <span id="member-generate_insights-101"></span>[`generate_insights()`](https://reference.langchain.com/python/langsmith/client/Client/generate_insights)
- <span id="member-poll_insights-102"></span>[`poll_insights()`](https://reference.langchain.com/python/langsmith/client/Client/poll_insights)
- <span id="member-get_insights_report-103"></span>[`get_insights_report()`](https://reference.langchain.com/python/langsmith/client/Client/get_insights_report)
- <span id="member-list_project_issues-104"></span>[`list_project_issues()`](https://reference.langchain.com/python/langsmith/client/Client/list_project_issues)

## 相关文档 {#related-docs}

- [智能体评估](https://docs.langchain.com/oss/python/langchain/test/evals)
- [BYOC 使用指南](https://docs.langchain.com/langsmith/byoc-usage)
- [通过预签名 URL 收集反馈](https://docs.langchain.com/langsmith/presigned-feedback-tokens)
- [配置线程](https://docs.langchain.com/langsmith/threads)
- [为规则配置 Webhook 通知](https://docs.langchain.com/langsmith/webhooks)
