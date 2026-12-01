---
title: LangsmithClient
kind: interface
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient
descriptionZh: 通过同步客户端调用 LangChain REST API。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L64
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

通过同步客户端调用 LangChain REST API。可以通过 [`async()`](#member-async-0) 切换到异步执行。

建议重复使用同一个客户端实例来发起请求。每个客户端拥有自己的连接池和线程池；复用连接和线程可减少延迟并节省内存。限流按客户端实例处理，因此同时使用多个实例无法共同遵守同一限额。

连接和线程闲置后会自动释放。应用需要尽快释放闲置资源时，可调用 [`close()`](#member-close-49)。

## 签名

```java
public interface LangsmithClient
```

## 客户端方法

### 执行方式、响应和配置

##### [`async`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/async) {#member-async-0}

`public LangsmithClientAsync async()`

返回异步执行的 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync)。返回的客户端与当前客户端共享连接池和线程池等资源。

##### [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/withRawResponse) {#member-withRawResponse-1}

`public WithRawResponse withRawResponse()`

返回一个视图，可查看各方法的原始 HTTP 响应。

##### [`withOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/withOptions) {#member-withOptions-2}

`public LangsmithClient withOptions(Consumer<ClientOptions.Builder> modifier)`

应用 `modifier` 指定的选项修改，并返回应用这些修改后的视图。原服务不变。

### 资源服务

##### [`sessions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/sessions) {#member-sessions-3}

`public SessionService sessions()`

返回项目（会话）服务。

##### [`orgs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/orgs) {#member-orgs-4}

`public OrgService orgs()`

返回组织服务。

##### [`oauth`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/oauth) {#member-oauth-5}

`public OAuthService oauth()`

返回OAuth服务。

##### [`sso`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/sso) {#member-sso-6}

`public SsoService sso()`

返回单点登录服务。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/apiKey) {#member-apiKey-7}

`public ApiKeyService apiKey()`

返回API 密钥服务。

##### [`examples`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/examples) {#member-examples-8}

`public ExampleService examples()`

返回数据集示例服务。

##### [`datasets`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/datasets) {#member-datasets-9}

`public DatasetService datasets()`

返回数据集服务。

##### [`runs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/runs) {#member-runs-10}

`public RunService runs()`

返回运行记录服务。

##### [`feedback`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/feedback) {#member-feedback-11}

`public FeedbackService feedback()`

返回反馈服务。

##### [`public_`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/public_) {#member-public_-12}

`public PublicService public_()`

返回公开资源服务。

##### [`annotationQueues`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/annotationQueues) {#member-annotationQueues-13}

`public AnnotationQueueService annotationQueues()`

返回标注队列服务。

##### [`ace`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/ace) {#member-ace-14}

`public AceService ace()`

返回ACE服务。

##### [`bulkExports`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/bulkExports) {#member-bulkExports-15}

`public BulkExportService bulkExports()`

返回批量导出服务。

##### [`tenants`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/tenants) {#member-tenants-16}

`public TenantService tenants()`

返回租户服务。

##### [`info`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/info) {#member-info-17}

`public InfoService info()`

返回服务信息服务。

##### [`feedbackConfigs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/feedbackConfigs) {#member-feedbackConfigs-18}

`public FeedbackConfigService feedbackConfigs()`

返回反馈配置服务。

##### [`modelPriceMap`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/modelPriceMap) {#member-modelPriceMap-19}

`public ModelPriceMapService modelPriceMap()`

返回模型价格表服务。

##### [`usageLimits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/usageLimits) {#member-usageLimits-20}

`public UsageLimitService usageLimits()`

返回用量限制服务。

##### [`ttlSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/ttlSettings) {#member-ttlSettings-21}

`public TtlSettingService ttlSettings()`

返回数据保留期限设置服务。

##### [`prompts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/prompts) {#member-prompts-22}

`public PromptService prompts()`

返回提示词服务。

##### [`promptWebhooks`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/promptWebhooks) {#member-promptWebhooks-23}

`public PromptWebhookService promptWebhooks()`

返回提示词 Webhook服务。

##### [`workspaces`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/workspaces) {#member-workspaces-24}

`public WorkspaceService workspaces()`

返回工作区服务。

##### [`playgroundSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/playgroundSettings) {#member-playgroundSettings-25}

`public PlaygroundSettingService playgroundSettings()`

返回Playground 设置服务。

##### [`me`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/me) {#member-me-26}

`public MeService me()`

返回当前用户服务。

##### [`serviceAccounts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/serviceAccounts) {#member-serviceAccounts-27}

`public ServiceAccountService serviceAccounts()`

返回服务账户服务。

##### [`charts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/charts) {#member-charts-28}

`public ChartService charts()`

返回图表服务。

##### [`orgCharts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/orgCharts) {#member-orgCharts-29}

`public OrgChartService orgCharts()`

返回组织图表服务。

##### [`repos`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/repos) {#member-repos-30}

`public RepoService repos()`

返回仓库服务。

##### [`commits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/commits) {#member-commits-31}

`public CommitService commits()`

返回提交服务。

##### [`settings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/settings) {#member-settings-32}

`public SettingService settings()`

返回设置服务。

##### [`comments`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/comments) {#member-comments-33}

`public CommentService comments()`

返回评论服务。

##### [`platform`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/platform) {#member-platform-34}

`public PlatformService platform()`

返回平台服务。

### 顶层 API 方法

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-35}

`public ClientUpdateResponse update(String repo, ClientUpdateParams params)`

为仓库点赞。参数 `repo` 指定仓库。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-36}

`public ClientUpdateResponse update(String repo, ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。参数 `repo` 指定仓库。可通过 `requestOptions` 指定该请求的选项。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-37}

`public ClientUpdateResponse update(ClientUpdateParams params)`

为仓库点赞。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-38}

`public ClientUpdateResponse update(ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。可通过 `requestOptions` 指定该请求的选项。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/events) {#member-events-39}

`public ClientEventsResponse events(ClientEventsParams params)`

创建事件。此重载使用 `RequestOptions.none()`。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/events) {#member-events-40}

`public ClientEventsResponse events(ClientEventsParams params, RequestOptions requestOptions)`

创建事件。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-41}

`public ClientLoginResponse login()`

登录。此重载使用 `RequestOptions.none()`。使用 `ClientLoginParams.none()` 作为参数。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-42}

`public ClientLoginResponse login(ClientLoginParams params, RequestOptions requestOptions)`

登录。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-43}

`public ClientLoginResponse login(ClientLoginParams params)`

登录。此重载使用 `RequestOptions.none()`。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-44}

`public ClientLoginResponse login(RequestOptions requestOptions)`

登录。可通过 `requestOptions` 指定该请求的选项。使用 `ClientLoginParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-45}

`public ClientRetrieveOkResponse retrieveOk()`

调用 `ok` 端点。此重载使用 `RequestOptions.none()`。使用 `ClientRetrieveOkParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-46}

`public ClientRetrieveOkResponse retrieveOk(ClientRetrieveOkParams params, RequestOptions requestOptions)`

调用 `ok` 端点。可通过 `requestOptions` 指定该请求的选项。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-47}

`public ClientRetrieveOkResponse retrieveOk(ClientRetrieveOkParams params)`

调用 `ok` 端点。此重载使用 `RequestOptions.none()`。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-48}

`public ClientRetrieveOkResponse retrieveOk(RequestOptions requestOptions)`

调用 `ok` 端点。可通过 `requestOptions` 指定该请求的选项。使用 `ClientRetrieveOkParams.none()` 作为参数。

### 资源释放

##### [`close`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/close) {#member-close-49}

`public void close()`

关闭客户端并释放底层资源。客户端设计为长期复用，因此不实现 `AutoCloseable`，通常不应通过 `try-with-resources` 同步关闭。默认 HTTP 客户端会自动释放闲置的线程和连接，通常不必主动调用此方法。

## 原始 HTTP 响应视图

`WithRawResponse` 是客户端的嵌套接口，提供各方法的原始 HTTP 响应。下列成员与主接口的同名成员属于不同接口。

##### [`withOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/withOptions) {#member-withOptions-50}

`public LangsmithClient.WithRawResponse withOptions(Consumer<ClientOptions.Builder> modifier)`

应用 `modifier` 指定的选项修改，并返回应用这些修改后的视图。原服务不变。

### 资源服务的原始响应视图

##### [`sessions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/sessions) {#member-sessions-51}

`public SessionService.WithRawResponse sessions()`

返回项目（会话）服务的原始响应视图。

##### [`orgs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/orgs) {#member-orgs-52}

`public OrgService.WithRawResponse orgs()`

返回组织服务的原始响应视图。

##### [`oauth`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/oauth) {#member-oauth-53}

`public OAuthService.WithRawResponse oauth()`

返回OAuth服务的原始响应视图。

##### [`sso`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/sso) {#member-sso-54}

`public SsoService.WithRawResponse sso()`

返回单点登录服务的原始响应视图。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/apiKey) {#member-apiKey-55}

`public ApiKeyService.WithRawResponse apiKey()`

返回API 密钥服务的原始响应视图。

##### [`examples`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/examples) {#member-examples-56}

`public ExampleService.WithRawResponse examples()`

返回数据集示例服务的原始响应视图。

##### [`datasets`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/datasets) {#member-datasets-57}

`public DatasetService.WithRawResponse datasets()`

返回数据集服务的原始响应视图。

##### [`runs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/runs) {#member-runs-58}

`public RunService.WithRawResponse runs()`

返回运行记录服务的原始响应视图。

##### [`feedback`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/feedback) {#member-feedback-59}

`public FeedbackService.WithRawResponse feedback()`

返回反馈服务的原始响应视图。

##### [`public_`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/public_) {#member-public_-60}

`public PublicService.WithRawResponse public_()`

返回公开资源服务的原始响应视图。

##### [`annotationQueues`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/annotationQueues) {#member-annotationQueues-61}

`public AnnotationQueueService.WithRawResponse annotationQueues()`

返回标注队列服务的原始响应视图。

##### [`ace`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/ace) {#member-ace-62}

`public AceService.WithRawResponse ace()`

返回ACE服务的原始响应视图。

##### [`bulkExports`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/bulkExports) {#member-bulkExports-63}

`public BulkExportService.WithRawResponse bulkExports()`

返回批量导出服务的原始响应视图。

##### [`tenants`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/tenants) {#member-tenants-64}

`public TenantService.WithRawResponse tenants()`

返回租户服务的原始响应视图。

##### [`info`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/info) {#member-info-65}

`public InfoService.WithRawResponse info()`

返回服务信息服务的原始响应视图。

##### [`feedbackConfigs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/feedbackConfigs) {#member-feedbackConfigs-66}

`public FeedbackConfigService.WithRawResponse feedbackConfigs()`

返回反馈配置服务的原始响应视图。

##### [`modelPriceMap`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/modelPriceMap) {#member-modelPriceMap-67}

`public ModelPriceMapService.WithRawResponse modelPriceMap()`

返回模型价格表服务的原始响应视图。

##### [`usageLimits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/usageLimits) {#member-usageLimits-68}

`public UsageLimitService.WithRawResponse usageLimits()`

返回用量限制服务的原始响应视图。

##### [`ttlSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/ttlSettings) {#member-ttlSettings-69}

`public TtlSettingService.WithRawResponse ttlSettings()`

返回数据保留期限设置服务的原始响应视图。

##### [`prompts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/prompts) {#member-prompts-70}

`public PromptService.WithRawResponse prompts()`

返回提示词服务的原始响应视图。

##### [`promptWebhooks`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/promptWebhooks) {#member-promptWebhooks-71}

`public PromptWebhookService.WithRawResponse promptWebhooks()`

返回提示词 Webhook服务的原始响应视图。

##### [`workspaces`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/workspaces) {#member-workspaces-72}

`public WorkspaceService.WithRawResponse workspaces()`

返回工作区服务的原始响应视图。

##### [`playgroundSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/playgroundSettings) {#member-playgroundSettings-73}

`public PlaygroundSettingService.WithRawResponse playgroundSettings()`

返回Playground 设置服务的原始响应视图。

##### [`me`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/me) {#member-me-74}

`public MeService.WithRawResponse me()`

返回当前用户服务的原始响应视图。

##### [`serviceAccounts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/serviceAccounts) {#member-serviceAccounts-75}

`public ServiceAccountService.WithRawResponse serviceAccounts()`

返回服务账户服务的原始响应视图。

##### [`charts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/charts) {#member-charts-76}

`public ChartService.WithRawResponse charts()`

返回图表服务的原始响应视图。

##### [`orgCharts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/orgCharts) {#member-orgCharts-77}

`public OrgChartService.WithRawResponse orgCharts()`

返回组织图表服务的原始响应视图。

##### [`repos`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/repos) {#member-repos-78}

`public RepoService.WithRawResponse repos()`

返回仓库服务的原始响应视图。

##### [`commits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/commits) {#member-commits-79}

`public CommitService.WithRawResponse commits()`

返回提交服务的原始响应视图。

##### [`settings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/settings) {#member-settings-80}

`public SettingService.WithRawResponse settings()`

返回设置服务的原始响应视图。

##### [`comments`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/comments) {#member-comments-81}

`public CommentService.WithRawResponse comments()`

返回评论服务的原始响应视图。

##### [`platform`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/platform) {#member-platform-82}

`public PlatformService.WithRawResponse platform()`

返回平台服务的原始响应视图。

### 顶层 API 的原始响应

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-83}

`public HttpResponseFor<ClientUpdateResponse> update(String repo, ClientUpdateParams params)`

为仓库点赞。参数 `repo` 指定仓库。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-84}

`public HttpResponseFor<ClientUpdateResponse> update(String repo, ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。参数 `repo` 指定仓库。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-85}

`public HttpResponseFor<ClientUpdateResponse> update(ClientUpdateParams params)`

为仓库点赞。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/update) {#member-update-86}

`public HttpResponseFor<ClientUpdateResponse> update(ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/events) {#member-events-87}

`public HttpResponseFor<ClientEventsResponse> events(ClientEventsParams params)`

创建事件。返回 `POST /api/v1/events` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/events) {#member-events-88}

`public HttpResponseFor<ClientEventsResponse> events(ClientEventsParams params, RequestOptions requestOptions)`

创建事件。返回 `POST /api/v1/events` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-89}

`public HttpResponseFor<ClientLoginResponse> login()`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。使用 `ClientLoginParams.none()` 作为参数。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-90}

`public HttpResponseFor<ClientLoginResponse> login(ClientLoginParams params, RequestOptions requestOptions)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-91}

`public HttpResponseFor<ClientLoginResponse> login(ClientLoginParams params)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/login) {#member-login-92}

`public HttpResponseFor<ClientLoginResponse> login(RequestOptions requestOptions)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。使用 `ClientLoginParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-93}

`public HttpResponseFor<ClientRetrieveOkResponse> retrieveOk()`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。使用 `ClientRetrieveOkParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-94}

`public HttpResponseFor<ClientRetrieveOkResponse> retrieveOk(ClientRetrieveOkParams params, RequestOptions requestOptions)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-95}

`public HttpResponseFor<ClientRetrieveOkResponse> retrieveOk(ClientRetrieveOkParams params)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应。此重载使用 `RequestOptions.none()`。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk) {#member-retrieveOk-96}

`public HttpResponseFor<ClientRetrieveOkResponse> retrieveOk(RequestOptions requestOptions)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应。可通过 `requestOptions` 指定该请求的选项。使用 `ClientRetrieveOkParams.none()` 作为参数。
