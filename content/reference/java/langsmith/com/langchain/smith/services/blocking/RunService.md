---
title: RunService
kind: interface
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService
descriptionZh: 同步访问 LangSmith 运行记录。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L39
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

通过 同步 LangSmith 客户端写入、查询、更新或删除运行记录。用 [`LangsmithClient.runs()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/runs) 取得该服务。另见[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。会发起 HTTP 请求的方法会等待结果，然后返回响应模型。

## 签名

```java
public interface RunService
```

## 服务方法

##### [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) {#member-withRawResponse-0}

`public WithRawResponse withRawResponse();`

返回可以读取各方法原始 HTTP 响应的服务视图。

##### [`withOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withOptions) {#member-withOptions-1}

`public RunService withOptions(Consumer<ClientOptions.Builder> modifier);`

应用指定的客户端选项，返回新的服务视图。原服务保持不变。

##### [`rules`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/rules) {#member-rules-2}

`public RuleService rules();`

取得运行规则服务，用于管理运行记录的自动化规则。

##### [`share`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/share) {#member-share-3}

`public ShareService share();`

取得运行共享服务，用于创建、查看或撤销运行记录的共享链接。

##### [`group`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/group) {#member-group-4}

`public GroupService group();`

取得运行分组服务，用于按条件对运行记录分组和统计。

##### [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create) {#member-create-5}

`public RunCreateResponse create(RunCreateParams params);`

将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 `Run` 架构。

##### [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create) {#member-create-6}

`public RunCreateResponse create(RunCreateParams params, RequestOptions requestOptions);`

将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 `Run` 架构。

##### [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create) {#member-create-7}

`public RunCreateResponse create(Run run, RequestOptions requestOptions);`

将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 `Run` 架构。

##### [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create) {#member-create-8}

`public RunCreateResponse create(Run run);`

将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 `Run` 架构。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-9}

`public RunSchema retrieve(String runId);`

按 ID 获取指定运行记录。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-10}

`public RunSchema retrieve(String runId, RunRetrieveParams params, RequestOptions requestOptions);`

按 ID 获取指定运行记录。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-11}

`public RunSchema retrieve(String runId, RunRetrieveParams params);`

按 ID 获取指定运行记录。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-12}

`public RunSchema retrieve(RunRetrieveParams params, RequestOptions requestOptions);`

按 ID 获取指定运行记录。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-13}

`public RunSchema retrieve(RunRetrieveParams params);`

按 ID 获取指定运行记录。

##### [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve) {#member-retrieve-14}

`public RunSchema retrieve(String runId, RequestOptions requestOptions);`

按 ID 获取指定运行记录。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update) {#member-update-15}

`public RunUpdateResponse update(JsonValue runId, RunUpdateParams params);`

按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update) {#member-update-16}

`public RunUpdateResponse update(JsonValue runId, RunUpdateParams params, RequestOptions requestOptions);`

按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update) {#member-update-17}

`public RunUpdateResponse update(RunUpdateParams params);`

按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。

##### [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update) {#member-update-18}

`public RunUpdateResponse update(RunUpdateParams params, RequestOptions requestOptions);`

按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。

##### [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete) {#member-delete-19}

`public RunDeleteResponse delete();`

按追踪 ID 或元数据键值对删除指定的运行记录。

##### [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete) {#member-delete-20}

`public RunDeleteResponse delete(RunDeleteParams params, RequestOptions requestOptions);`

按追踪 ID 或元数据键值对删除指定的运行记录。

##### [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete) {#member-delete-21}

`public RunDeleteResponse delete(RunDeleteParams params);`

按追踪 ID 或元数据键值对删除指定的运行记录。

##### [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete) {#member-delete-22}

`public RunDeleteResponse delete(RequestOptions requestOptions);`

按追踪 ID 或元数据键值对删除指定的运行记录。

##### [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery) {#member-generateQuery-23}

`public ResponseBodyForRunsGenerateQuery generateQuery(RunGenerateQueryParams params);`

将自然语言描述转换为可用于筛选运行记录的查询表达式。

##### [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery) {#member-generateQuery-24}

`public ResponseBodyForRunsGenerateQuery generateQuery(RunGenerateQueryParams params, RequestOptions requestOptions);`

将自然语言描述转换为可用于筛选运行记录的查询表达式。

##### [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery) {#member-generateQuery-25}

`public ResponseBodyForRunsGenerateQuery generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery, RequestOptions requestOptions);`

将自然语言描述转换为可用于筛选运行记录的查询表达式。

##### [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery) {#member-generateQuery-26}

`public ResponseBodyForRunsGenerateQuery generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery);`

将自然语言描述转换为可用于筛选运行记录的查询表达式。

##### [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch) {#member-ingestBatch-27}

`public RunIngestBatchResponse ingestBatch();`

在一个 JSON 请求中批量写入运行记录。请求正文必须包含 `post`、`patch` 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 `/runs/multipart`。

##### [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch) {#member-ingestBatch-28}

`public RunIngestBatchResponse ingestBatch(RunIngestBatchParams params, RequestOptions requestOptions);`

在一个 JSON 请求中批量写入运行记录。请求正文必须包含 `post`、`patch` 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 `/runs/multipart`。

##### [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch) {#member-ingestBatch-29}

`public RunIngestBatchResponse ingestBatch(RunIngestBatchParams params);`

在一个 JSON 请求中批量写入运行记录。请求正文必须包含 `post`、`patch` 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 `/runs/multipart`。

##### [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch) {#member-ingestBatch-30}

`public RunIngestBatchResponse ingestBatch(RequestOptions requestOptions);`

在一个 JSON 请求中批量写入运行记录。请求正文必须包含 `post`、`patch` 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 `/runs/multipart`。

##### [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart) {#member-ingestMultipart-31}

`public RunIngestMultipartResponse ingestMultipart();`

在一个 `multipart/form-data` 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。

每个部分的名称采用 `<event>.<run_id>[.<field>]` 格式。`event` 可以是 `post`、`patch`、`feedback` 或 `attachment`。

- `post|patch.<run_id>`：JSON 格式的运行记录数据。
- `post|patch.<run_id>.<field>`：单独传输的运行记录字段，可以是 `inputs`、`outputs`、`events`、`error`、`extra` 或 `serialized`。
- `feedback.<run_id>`：JSON 格式的反馈数据，必须包含 `trace_id`。
- `attachment.<run_id>.<filename>`：存入 S3 的任意二进制附件。

每个部分都要设置 `Content-Type`，并提供 `Content-Length` 标头或 `length` 参数。单个部分不能设置 `Content-Encoding`；整个请求可设置 `Content-Encoding: gzip` 或 `Content-Encoding: zstd`。

##### [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart) {#member-ingestMultipart-32}

`public RunIngestMultipartResponse ingestMultipart(RunIngestMultipartParams params, RequestOptions requestOptions);`

在一个 `multipart/form-data` 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。

##### [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart) {#member-ingestMultipart-33}

`public RunIngestMultipartResponse ingestMultipart(RunIngestMultipartParams params);`

在一个 `multipart/form-data` 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。

##### [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart) {#member-ingestMultipart-34}

`public RunIngestMultipartResponse ingestMultipart(RequestOptions requestOptions);`

在一个 `multipart/form-data` 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。

##### [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query) {#member-query-35}

`public RunQueryResponse query(RunQueryParams params);`

根据请求正文中的查询条件查找运行记录。

##### [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query) {#member-query-36}

`public RunQueryResponse query(RunQueryParams params, RequestOptions requestOptions);`

根据请求正文中的查询条件查找运行记录。

##### [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query) {#member-query-37}

`public RunQueryResponse query(BodyParamsForRunSchema bodyParamsForRunSchema, RequestOptions requestOptions);`

根据请求正文中的查询条件查找运行记录。

##### [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query) {#member-query-38}

`public RunQueryResponse query(BodyParamsForRunSchema bodyParamsForRunSchema);`

根据请求正文中的查询条件查找运行记录。

##### [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview) {#member-retrieveThreadPreview-39}

`public RunRetrieveThreadPreviewResponse retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params);`

按线程 ID 获取预览。

##### [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview) {#member-retrieveThreadPreview-40}

`public RunRetrieveThreadPreviewResponse retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);`

按线程 ID 获取预览。

##### [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview) {#member-retrieveThreadPreview-41}

`public RunRetrieveThreadPreviewResponse retrieveThreadPreview(RunRetrieveThreadPreviewParams params);`

按线程 ID 获取预览。

##### [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview) {#member-retrieveThreadPreview-42}

`public RunRetrieveThreadPreviewResponse retrieveThreadPreview(RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);`

按线程 ID 获取预览。

##### [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats) {#member-stats-43}

`public RunStatsResponse stats(RunStatsParams params);`

根据请求正文中的查询条件，获取匹配运行记录的统计数据。

##### [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats) {#member-stats-44}

`public RunStatsResponse stats(RunStatsParams params, RequestOptions requestOptions);`

根据请求正文中的查询条件，获取匹配运行记录的统计数据。

##### [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats) {#member-stats-45}

`public RunStatsResponse stats(RunStatsQueryParams runStatsQueryParams, RequestOptions requestOptions);`

根据请求正文中的查询条件，获取匹配运行记录的统计数据。

##### [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats) {#member-stats-46}

`public RunStatsResponse stats(RunStatsQueryParams runStatsQueryParams);`

根据请求正文中的查询条件，获取匹配运行记录的统计数据。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-47}

`public RunUpdate2Response update2(String runId);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-48}

`public RunUpdate2Response update2(String runId, RunUpdate2Params params, RequestOptions requestOptions);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-49}

`public RunUpdate2Response update2(String runId, RunUpdate2Params params);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-50}

`public RunUpdate2Response update2(RunUpdate2Params params, RequestOptions requestOptions);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-51}

`public RunUpdate2Response update2(RunUpdate2Params params);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

##### [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2) {#member-update2-52}

`public RunUpdate2Response update2(String runId, RequestOptions requestOptions);`

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

## 原始 HTTP 响应视图

用 `withRawResponse()` 取得 `WithRawResponse`。该视图保留对应请求的行为，同时可以读取原始 HTTP 响应。使用完毕后关闭响应。

##### `withOptions` {#member-withOptions-53}

`public RunService.WithRawResponse withOptions(Consumer<ClientOptions.Builder> modifier);`

应用指定的客户端选项，返回新的服务视图。原服务保持不变。

##### `rules` {#member-rules-54}

`public RuleService.WithRawResponse rules();`

取得运行规则服务，用于管理运行记录的自动化规则。返回可读取原始 HTTP 响应的子服务视图。

##### `share` {#member-share-55}

`public ShareService.WithRawResponse share();`

取得运行共享服务，用于创建、查看或撤销运行记录的共享链接。返回可读取原始 HTTP 响应的子服务视图。

##### `group` {#member-group-56}

`public GroupService.WithRawResponse group();`

取得运行分组服务，用于按条件对运行记录分组和统计。返回可读取原始 HTTP 响应的子服务视图。

##### `create` {#member-create-57}

`public HttpResponseFor<RunCreateResponse> create(RunCreateParams params);`

返回 `POST /runs` 的原始 HTTP 响应。请求语义同 [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create)。

##### `create` {#member-create-58}

`public HttpResponseFor<RunCreateResponse> create(RunCreateParams params, RequestOptions requestOptions);`

返回 `POST /runs` 的原始 HTTP 响应。请求语义同 [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create)。

##### `create` {#member-create-59}

`public HttpResponseFor<RunCreateResponse> create(Run run, RequestOptions requestOptions);`

返回 `POST /runs` 的原始 HTTP 响应。请求语义同 [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create)。

##### `create` {#member-create-60}

`public HttpResponseFor<RunCreateResponse> create(Run run);`

返回 `POST /runs` 的原始 HTTP 响应。请求语义同 [`create`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/create)。

##### `retrieve` {#member-retrieve-61}

`public HttpResponseFor<RunSchema> retrieve(String runId);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `retrieve` {#member-retrieve-62}

`public HttpResponseFor<RunSchema> retrieve(String runId, RunRetrieveParams params, RequestOptions requestOptions);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `retrieve` {#member-retrieve-63}

`public HttpResponseFor<RunSchema> retrieve(String runId, RunRetrieveParams params);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `retrieve` {#member-retrieve-64}

`public HttpResponseFor<RunSchema> retrieve(RunRetrieveParams params, RequestOptions requestOptions);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `retrieve` {#member-retrieve-65}

`public HttpResponseFor<RunSchema> retrieve(RunRetrieveParams params);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `retrieve` {#member-retrieve-66}

`public HttpResponseFor<RunSchema> retrieve(String runId, RequestOptions requestOptions);`

返回 `GET /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`retrieve`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieve)。

##### `update` {#member-update-67}

`public HttpResponseFor<RunUpdateResponse> update(JsonValue runId, RunUpdateParams params);`

返回 `PATCH /runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update)。

##### `update` {#member-update-68}

`public HttpResponseFor<RunUpdateResponse> update(JsonValue runId, RunUpdateParams params, RequestOptions requestOptions);`

返回 `PATCH /runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update)。

##### `update` {#member-update-69}

`public HttpResponseFor<RunUpdateResponse> update(RunUpdateParams params);`

返回 `PATCH /runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update)。

##### `update` {#member-update-70}

`public HttpResponseFor<RunUpdateResponse> update(RunUpdateParams params, RequestOptions requestOptions);`

返回 `PATCH /runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update)。

##### `delete` {#member-delete-71}

`public HttpResponseFor<RunDeleteResponse> delete();`

返回 `POST /api/v1/runs/delete` 的原始 HTTP 响应。请求语义同 [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete)。

##### `delete` {#member-delete-72}

`public HttpResponseFor<RunDeleteResponse> delete(RunDeleteParams params, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/delete` 的原始 HTTP 响应。请求语义同 [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete)。

##### `delete` {#member-delete-73}

`public HttpResponseFor<RunDeleteResponse> delete(RunDeleteParams params);`

返回 `POST /api/v1/runs/delete` 的原始 HTTP 响应。请求语义同 [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete)。

##### `delete` {#member-delete-74}

`public HttpResponseFor<RunDeleteResponse> delete(RequestOptions requestOptions);`

返回 `POST /api/v1/runs/delete` 的原始 HTTP 响应。请求语义同 [`delete`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/delete)。

##### `generateQuery` {#member-generateQuery-75}

`public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RunGenerateQueryParams params);`

返回 `POST /api/v1/runs/generate-query` 的原始 HTTP 响应。请求语义同 [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery)。

##### `generateQuery` {#member-generateQuery-76}

`public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RunGenerateQueryParams params, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/generate-query` 的原始 HTTP 响应。请求语义同 [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery)。

##### `generateQuery` {#member-generateQuery-77}

`public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/generate-query` 的原始 HTTP 响应。请求语义同 [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery)。

##### `generateQuery` {#member-generateQuery-78}

`public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery);`

返回 `POST /api/v1/runs/generate-query` 的原始 HTTP 响应。请求语义同 [`generateQuery`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery)。

##### `ingestBatch` {#member-ingestBatch-79}

`public HttpResponseFor<RunIngestBatchResponse> ingestBatch();`

返回 `POST /runs/batch` 的原始 HTTP 响应。请求语义同 [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch)。

##### `ingestBatch` {#member-ingestBatch-80}

`public HttpResponseFor<RunIngestBatchResponse> ingestBatch(RunIngestBatchParams params, RequestOptions requestOptions);`

返回 `POST /runs/batch` 的原始 HTTP 响应。请求语义同 [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch)。

##### `ingestBatch` {#member-ingestBatch-81}

`public HttpResponseFor<RunIngestBatchResponse> ingestBatch(RunIngestBatchParams params);`

返回 `POST /runs/batch` 的原始 HTTP 响应。请求语义同 [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch)。

##### `ingestBatch` {#member-ingestBatch-82}

`public HttpResponseFor<RunIngestBatchResponse> ingestBatch(RequestOptions requestOptions);`

返回 `POST /runs/batch` 的原始 HTTP 响应。请求语义同 [`ingestBatch`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestBatch)。

##### `ingestMultipart` {#member-ingestMultipart-83}

`public HttpResponseFor<RunIngestMultipartResponse> ingestMultipart();`

返回 `POST /runs/multipart` 的原始 HTTP 响应。请求语义同 [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart)。

##### `ingestMultipart` {#member-ingestMultipart-84}

`public HttpResponseFor<RunIngestMultipartResponse> ingestMultipart(RunIngestMultipartParams params, RequestOptions requestOptions);`

返回 `POST /runs/multipart` 的原始 HTTP 响应。请求语义同 [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart)。

##### `ingestMultipart` {#member-ingestMultipart-85}

`public HttpResponseFor<RunIngestMultipartResponse> ingestMultipart(RunIngestMultipartParams params);`

返回 `POST /runs/multipart` 的原始 HTTP 响应。请求语义同 [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart)。

##### `ingestMultipart` {#member-ingestMultipart-86}

`public HttpResponseFor<RunIngestMultipartResponse> ingestMultipart(RequestOptions requestOptions);`

返回 `POST /runs/multipart` 的原始 HTTP 响应。请求语义同 [`ingestMultipart`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/ingestMultipart)。

##### `query` {#member-query-87}

`public HttpResponseFor<RunQueryResponse> query(RunQueryParams params);`

返回 `POST /api/v1/runs/query` 的原始 HTTP 响应。请求语义同 [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query)。

##### `query` {#member-query-88}

`public HttpResponseFor<RunQueryResponse> query(RunQueryParams params, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/query` 的原始 HTTP 响应。请求语义同 [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query)。

##### `query` {#member-query-89}

`public HttpResponseFor<RunQueryResponse> query(BodyParamsForRunSchema bodyParamsForRunSchema, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/query` 的原始 HTTP 响应。请求语义同 [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query)。

##### `query` {#member-query-90}

`public HttpResponseFor<RunQueryResponse> query(BodyParamsForRunSchema bodyParamsForRunSchema);`

返回 `POST /api/v1/runs/query` 的原始 HTTP 响应。请求语义同 [`query`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/query)。

##### `retrieveThreadPreview` {#member-retrieveThreadPreview-91}

`public HttpResponseFor<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params);`

返回 `GET /api/v1/runs/threads/{thread_id}` 的原始 HTTP 响应。请求语义同 [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview)。

##### `retrieveThreadPreview` {#member-retrieveThreadPreview-92}

`public HttpResponseFor<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);`

返回 `GET /api/v1/runs/threads/{thread_id}` 的原始 HTTP 响应。请求语义同 [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview)。

##### `retrieveThreadPreview` {#member-retrieveThreadPreview-93}

`public HttpResponseFor<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(RunRetrieveThreadPreviewParams params);`

返回 `GET /api/v1/runs/threads/{thread_id}` 的原始 HTTP 响应。请求语义同 [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview)。

##### `retrieveThreadPreview` {#member-retrieveThreadPreview-94}

`public HttpResponseFor<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);`

返回 `GET /api/v1/runs/threads/{thread_id}` 的原始 HTTP 响应。请求语义同 [`retrieveThreadPreview`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/retrieveThreadPreview)。

##### `stats` {#member-stats-95}

`public HttpResponseFor<RunStatsResponse> stats(RunStatsParams params);`

返回 `POST /api/v1/runs/stats` 的原始 HTTP 响应。请求语义同 [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats)。

##### `stats` {#member-stats-96}

`public HttpResponseFor<RunStatsResponse> stats(RunStatsParams params, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/stats` 的原始 HTTP 响应。请求语义同 [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats)。

##### `stats` {#member-stats-97}

`public HttpResponseFor<RunStatsResponse> stats(RunStatsQueryParams runStatsQueryParams, RequestOptions requestOptions);`

返回 `POST /api/v1/runs/stats` 的原始 HTTP 响应。请求语义同 [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats)。

##### `stats` {#member-stats-98}

`public HttpResponseFor<RunStatsResponse> stats(RunStatsQueryParams runStatsQueryParams);`

返回 `POST /api/v1/runs/stats` 的原始 HTTP 响应。请求语义同 [`stats`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats)。

##### `update2` {#member-update2-99}

`public HttpResponseFor<RunUpdate2Response> update2(String runId);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。

##### `update2` {#member-update2-100}

`public HttpResponseFor<RunUpdate2Response> update2(String runId, RunUpdate2Params params, RequestOptions requestOptions);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。

##### `update2` {#member-update2-101}

`public HttpResponseFor<RunUpdate2Response> update2(String runId, RunUpdate2Params params);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。

##### `update2` {#member-update2-102}

`public HttpResponseFor<RunUpdate2Response> update2(RunUpdate2Params params, RequestOptions requestOptions);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。

##### `update2` {#member-update2-103}

`public HttpResponseFor<RunUpdate2Response> update2(RunUpdate2Params params);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。

##### `update2` {#member-update2-104}

`public HttpResponseFor<RunUpdate2Response> update2(String runId, RequestOptions requestOptions);`

返回 `PATCH /api/v1/runs/{run_id}` 的原始 HTTP 响应。请求语义同 [`update2`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update2)。
