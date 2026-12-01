---
title: LangsmithClientAsync
kind: interface
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync
descriptionZh: 通过异步客户端调用 LangChain REST API。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L64
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

通过异步客户端调用 LangChain REST API。可以通过 [`sync()`](#member-sync-0) 切换到同步执行。

建议重复使用同一个客户端实例来发起请求。每个客户端拥有自己的连接池和线程池；复用连接和线程可减少延迟并节省内存。限流按客户端实例处理，因此同时使用多个实例无法共同遵守同一限额。

连接和线程闲置后会自动释放。应用需要尽快释放闲置资源时，可调用 [`close()`](#member-close-49)。

## 签名

```java
public interface LangsmithClientAsync
```

## 客户端方法

### 执行方式、响应和配置

##### [`sync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sync) {#member-sync-0}

`public LangsmithClient sync()`

返回同步执行的 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient)。返回的客户端与当前客户端共享连接池和线程池等资源。

##### [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/withRawResponse) {#member-withRawResponse-1}

`public WithRawResponse withRawResponse()`

返回一个视图，可查看各方法的原始 HTTP 响应。

##### [`withOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/withOptions) {#member-withOptions-2}

`public LangsmithClientAsync withOptions(Consumer<ClientOptions.Builder> modifier)`

应用 `modifier` 指定的选项修改，并返回应用这些修改后的视图。

### 资源服务

##### [`sessions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sessions) {#member-sessions-3}

`public SessionServiceAsync sessions()`

返回项目（会话）服务。

##### [`orgs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/orgs) {#member-orgs-4}

`public OrgServiceAsync orgs()`

返回组织服务。

##### [`oauth`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/oauth) {#member-oauth-5}

`public OAuthServiceAsync oauth()`

返回OAuth服务。

##### [`sso`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sso) {#member-sso-6}

`public SsoServiceAsync sso()`

返回单点登录服务。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/apiKey) {#member-apiKey-7}

`public ApiKeyServiceAsync apiKey()`

返回API 密钥服务。

##### [`examples`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/examples) {#member-examples-8}

`public ExampleServiceAsync examples()`

返回数据集示例服务。

##### [`datasets`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/datasets) {#member-datasets-9}

`public DatasetServiceAsync datasets()`

返回数据集服务。

##### [`runs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/runs) {#member-runs-10}

`public RunServiceAsync runs()`

返回运行记录服务。

##### [`feedback`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/feedback) {#member-feedback-11}

`public FeedbackServiceAsync feedback()`

返回反馈服务。

##### [`public_`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/public_) {#member-public_-12}

`public PublicServiceAsync public_()`

返回公开资源服务。

##### [`annotationQueues`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/annotationQueues) {#member-annotationQueues-13}

`public AnnotationQueueServiceAsync annotationQueues()`

返回标注队列服务。

##### [`ace`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/ace) {#member-ace-14}

`public AceServiceAsync ace()`

返回ACE服务。

##### [`bulkExports`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/bulkExports) {#member-bulkExports-15}

`public BulkExportServiceAsync bulkExports()`

返回批量导出服务。

##### [`tenants`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/tenants) {#member-tenants-16}

`public TenantServiceAsync tenants()`

返回租户服务。

##### [`info`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/info) {#member-info-17}

`public InfoServiceAsync info()`

返回服务信息服务。

##### [`feedbackConfigs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/feedbackConfigs) {#member-feedbackConfigs-18}

`public FeedbackConfigServiceAsync feedbackConfigs()`

返回反馈配置服务。

##### [`modelPriceMap`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/modelPriceMap) {#member-modelPriceMap-19}

`public ModelPriceMapServiceAsync modelPriceMap()`

返回模型价格表服务。

##### [`usageLimits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/usageLimits) {#member-usageLimits-20}

`public UsageLimitServiceAsync usageLimits()`

返回用量限制服务。

##### [`ttlSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/ttlSettings) {#member-ttlSettings-21}

`public TtlSettingServiceAsync ttlSettings()`

返回数据保留期限设置服务。

##### [`prompts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/prompts) {#member-prompts-22}

`public PromptServiceAsync prompts()`

返回提示词服务。

##### [`promptWebhooks`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/promptWebhooks) {#member-promptWebhooks-23}

`public PromptWebhookServiceAsync promptWebhooks()`

返回提示词 Webhook服务。

##### [`workspaces`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/workspaces) {#member-workspaces-24}

`public WorkspaceServiceAsync workspaces()`

返回工作区服务。

##### [`playgroundSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/playgroundSettings) {#member-playgroundSettings-25}

`public PlaygroundSettingServiceAsync playgroundSettings()`

返回Playground 设置服务。

##### [`me`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/me) {#member-me-26}

`public MeServiceAsync me()`

返回当前用户服务。

##### [`serviceAccounts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/serviceAccounts) {#member-serviceAccounts-27}

`public ServiceAccountServiceAsync serviceAccounts()`

返回服务账户服务。

##### [`charts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/charts) {#member-charts-28}

`public ChartServiceAsync charts()`

返回图表服务。

##### [`orgCharts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/orgCharts) {#member-orgCharts-29}

`public OrgChartServiceAsync orgCharts()`

返回组织图表服务。

##### [`repos`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/repos) {#member-repos-30}

`public RepoServiceAsync repos()`

返回仓库服务。

##### [`commits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/commits) {#member-commits-31}

`public CommitServiceAsync commits()`

返回提交服务。

##### [`settings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/settings) {#member-settings-32}

`public SettingServiceAsync settings()`

返回设置服务。

##### [`comments`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/comments) {#member-comments-33}

`public CommentServiceAsync comments()`

返回评论服务。

##### [`platform`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/platform) {#member-platform-34}

`public PlatformServiceAsync platform()`

返回平台服务。

### 顶层 API 方法

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-35}

`public CompletableFuture<ClientUpdateResponse> update(String repo, ClientUpdateParams params)`

为仓库点赞。参数 `repo` 指定仓库。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-36}

`public CompletableFuture<ClientUpdateResponse> update(String repo, ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。参数 `repo` 指定仓库。可通过 `requestOptions` 指定该请求的选项。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-37}

`public CompletableFuture<ClientUpdateResponse> update(ClientUpdateParams params)`

为仓库点赞。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-38}

`public CompletableFuture<ClientUpdateResponse> update(ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。可通过 `requestOptions` 指定该请求的选项。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/events) {#member-events-39}

`public CompletableFuture<ClientEventsResponse> events(ClientEventsParams params)`

创建事件。此重载使用 `RequestOptions.none()`。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/events) {#member-events-40}

`public CompletableFuture<ClientEventsResponse> events(ClientEventsParams params, RequestOptions requestOptions)`

创建事件。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-41}

`public CompletableFuture<ClientLoginResponse> login()`

登录。此重载使用 `RequestOptions.none()`。使用 `ClientLoginParams.none()` 作为参数。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-42}

`public CompletableFuture<ClientLoginResponse> login(ClientLoginParams params, RequestOptions requestOptions)`

登录。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-43}

`public CompletableFuture<ClientLoginResponse> login(ClientLoginParams params)`

登录。此重载使用 `RequestOptions.none()`。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-44}

`public CompletableFuture<ClientLoginResponse> login(RequestOptions requestOptions)`

登录。可通过 `requestOptions` 指定该请求的选项。使用 `ClientLoginParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-45}

`public CompletableFuture<ClientRetrieveOkResponse> retrieveOk()`

调用 `ok` 端点。此重载使用 `RequestOptions.none()`。使用 `ClientRetrieveOkParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-46}

`public CompletableFuture<ClientRetrieveOkResponse> retrieveOk(ClientRetrieveOkParams params, RequestOptions requestOptions)`

调用 `ok` 端点。可通过 `requestOptions` 指定该请求的选项。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-47}

`public CompletableFuture<ClientRetrieveOkResponse> retrieveOk(ClientRetrieveOkParams params)`

调用 `ok` 端点。此重载使用 `RequestOptions.none()`。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-48}

`public CompletableFuture<ClientRetrieveOkResponse> retrieveOk(RequestOptions requestOptions)`

调用 `ok` 端点。可通过 `requestOptions` 指定该请求的选项。使用 `ClientRetrieveOkParams.none()` 作为参数。

### 资源释放

##### [`close`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/close) {#member-close-49}

`public void close()`

关闭客户端并释放底层资源。客户端设计为长期复用，因此不实现 `AutoCloseable`，通常不应通过 `try-with-resources` 同步关闭。默认 HTTP 客户端会自动释放闲置的线程和连接，通常不必主动调用此方法。

## 原始 HTTP 响应视图

`WithRawResponse` 是客户端的嵌套接口，提供各方法的原始 HTTP 响应。下列成员与主接口的同名成员属于不同接口。

##### [`withOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/withOptions) {#member-withOptions-50}

`public LangsmithClientAsync.WithRawResponse withOptions(Consumer<ClientOptions.Builder> modifier)`

应用 `modifier` 指定的选项修改，并返回应用这些修改后的视图。原服务不变。

### 资源服务的原始响应视图

##### [`sessions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sessions) {#member-sessions-51}

`public SessionServiceAsync.WithRawResponse sessions()`

返回项目（会话）服务的原始响应视图。

##### [`orgs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/orgs) {#member-orgs-52}

`public OrgServiceAsync.WithRawResponse orgs()`

返回组织服务的原始响应视图。

##### [`oauth`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/oauth) {#member-oauth-53}

`public OAuthServiceAsync.WithRawResponse oauth()`

返回OAuth服务的原始响应视图。

##### [`sso`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sso) {#member-sso-54}

`public SsoServiceAsync.WithRawResponse sso()`

返回单点登录服务的原始响应视图。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/apiKey) {#member-apiKey-55}

`public ApiKeyServiceAsync.WithRawResponse apiKey()`

返回API 密钥服务的原始响应视图。

##### [`examples`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/examples) {#member-examples-56}

`public ExampleServiceAsync.WithRawResponse examples()`

返回数据集示例服务的原始响应视图。

##### [`datasets`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/datasets) {#member-datasets-57}

`public DatasetServiceAsync.WithRawResponse datasets()`

返回数据集服务的原始响应视图。

##### [`runs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/runs) {#member-runs-58}

`public RunServiceAsync.WithRawResponse runs()`

返回运行记录服务的原始响应视图。

##### [`feedback`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/feedback) {#member-feedback-59}

`public FeedbackServiceAsync.WithRawResponse feedback()`

返回反馈服务的原始响应视图。

##### [`public_`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/public_) {#member-public_-60}

`public PublicServiceAsync.WithRawResponse public_()`

返回公开资源服务的原始响应视图。

##### [`annotationQueues`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/annotationQueues) {#member-annotationQueues-61}

`public AnnotationQueueServiceAsync.WithRawResponse annotationQueues()`

返回标注队列服务的原始响应视图。

##### [`ace`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/ace) {#member-ace-62}

`public AceServiceAsync.WithRawResponse ace()`

返回ACE服务的原始响应视图。

##### [`bulkExports`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/bulkExports) {#member-bulkExports-63}

`public BulkExportServiceAsync.WithRawResponse bulkExports()`

返回批量导出服务的原始响应视图。

##### [`tenants`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/tenants) {#member-tenants-64}

`public TenantServiceAsync.WithRawResponse tenants()`

返回租户服务的原始响应视图。

##### [`info`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/info) {#member-info-65}

`public InfoServiceAsync.WithRawResponse info()`

返回服务信息服务的原始响应视图。

##### [`feedbackConfigs`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/feedbackConfigs) {#member-feedbackConfigs-66}

`public FeedbackConfigServiceAsync.WithRawResponse feedbackConfigs()`

返回反馈配置服务的原始响应视图。

##### [`modelPriceMap`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/modelPriceMap) {#member-modelPriceMap-67}

`public ModelPriceMapServiceAsync.WithRawResponse modelPriceMap()`

返回模型价格表服务的原始响应视图。

##### [`usageLimits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/usageLimits) {#member-usageLimits-68}

`public UsageLimitServiceAsync.WithRawResponse usageLimits()`

返回用量限制服务的原始响应视图。

##### [`ttlSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/ttlSettings) {#member-ttlSettings-69}

`public TtlSettingServiceAsync.WithRawResponse ttlSettings()`

返回数据保留期限设置服务的原始响应视图。

##### [`prompts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/prompts) {#member-prompts-70}

`public PromptServiceAsync.WithRawResponse prompts()`

返回提示词服务的原始响应视图。

##### [`promptWebhooks`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/promptWebhooks) {#member-promptWebhooks-71}

`public PromptWebhookServiceAsync.WithRawResponse promptWebhooks()`

返回提示词 Webhook服务的原始响应视图。

##### [`workspaces`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/workspaces) {#member-workspaces-72}

`public WorkspaceServiceAsync.WithRawResponse workspaces()`

返回工作区服务的原始响应视图。

##### [`playgroundSettings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/playgroundSettings) {#member-playgroundSettings-73}

`public PlaygroundSettingServiceAsync.WithRawResponse playgroundSettings()`

返回Playground 设置服务的原始响应视图。

##### [`me`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/me) {#member-me-74}

`public MeServiceAsync.WithRawResponse me()`

返回当前用户服务的原始响应视图。

##### [`serviceAccounts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/serviceAccounts) {#member-serviceAccounts-75}

`public ServiceAccountServiceAsync.WithRawResponse serviceAccounts()`

返回服务账户服务的原始响应视图。

##### [`charts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/charts) {#member-charts-76}

`public ChartServiceAsync.WithRawResponse charts()`

返回图表服务的原始响应视图。

##### [`orgCharts`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/orgCharts) {#member-orgCharts-77}

`public OrgChartServiceAsync.WithRawResponse orgCharts()`

返回组织图表服务的原始响应视图。

##### [`repos`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/repos) {#member-repos-78}

`public RepoServiceAsync.WithRawResponse repos()`

返回仓库服务的原始响应视图。

##### [`commits`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/commits) {#member-commits-79}

`public CommitServiceAsync.WithRawResponse commits()`

返回提交服务的原始响应视图。

##### [`settings`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/settings) {#member-settings-80}

`public SettingServiceAsync.WithRawResponse settings()`

返回设置服务的原始响应视图。

##### [`comments`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/comments) {#member-comments-81}

`public CommentServiceAsync.WithRawResponse comments()`

返回评论服务的原始响应视图。

##### [`platform`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/platform) {#member-platform-82}

`public PlatformServiceAsync.WithRawResponse platform()`

返回平台服务的原始响应视图。

### 顶层 API 的原始响应

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-83}

`public CompletableFuture<HttpResponseFor<ClientUpdateResponse>> update(String repo, ClientUpdateParams params)`

为仓库点赞。参数 `repo` 指定仓库。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-84}

`public CompletableFuture<HttpResponseFor<ClientUpdateResponse>> update(String repo, ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。参数 `repo` 指定仓库。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-85}

`public CompletableFuture<HttpResponseFor<ClientUpdateResponse>> update(ClientUpdateParams params)`

为仓库点赞。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update) {#member-update-86}

`public CompletableFuture<HttpResponseFor<ClientUpdateResponse>> update(ClientUpdateParams params, RequestOptions requestOptions)`

为仓库点赞。返回 `POST /api/v1/likes/{owner}/{repo}` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/events) {#member-events-87}

`public CompletableFuture<HttpResponseFor<ClientEventsResponse>> events(ClientEventsParams params)`

创建事件。返回 `POST /api/v1/events` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。

##### [`events`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/events) {#member-events-88}

`public CompletableFuture<HttpResponseFor<ClientEventsResponse>> events(ClientEventsParams params, RequestOptions requestOptions)`

创建事件。返回 `POST /api/v1/events` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-89}

`public CompletableFuture<HttpResponseFor<ClientLoginResponse>> login()`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。使用 `ClientLoginParams.none()` 作为参数。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-90}

`public CompletableFuture<HttpResponseFor<ClientLoginResponse>> login(ClientLoginParams params, RequestOptions requestOptions)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-91}

`public CompletableFuture<HttpResponseFor<ClientLoginResponse>> login(ClientLoginParams params)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。

##### [`login`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/login) {#member-login-92}

`public CompletableFuture<HttpResponseFor<ClientLoginResponse>> login(RequestOptions requestOptions)`

登录。返回 `POST /api/v1/login` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。使用 `ClientLoginParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-93}

`public CompletableFuture<HttpResponseFor<ClientRetrieveOkResponse>> retrieveOk()`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。使用 `ClientRetrieveOkParams.none()` 作为参数。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-94}

`public CompletableFuture<HttpResponseFor<ClientRetrieveOkResponse>> retrieveOk(ClientRetrieveOkParams params, RequestOptions requestOptions)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-95}

`public CompletableFuture<HttpResponseFor<ClientRetrieveOkResponse>> retrieveOk(ClientRetrieveOkParams params)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应对应的 future。此重载使用 `RequestOptions.none()`。

##### [`retrieveOk`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/retrieveOk) {#member-retrieveOk-96}

`public CompletableFuture<HttpResponseFor<ClientRetrieveOkResponse>> retrieveOk(RequestOptions requestOptions)`

调用 `ok` 端点。返回 `GET /api/v1/ok` 的原始 HTTP 响应对应的 future。可通过 `requestOptions` 指定该请求的选项。使用 `ClientRetrieveOkParams.none()` 作为参数。
