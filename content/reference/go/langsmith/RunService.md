---
title: RunService
kind: struct
source: https://reference.langchain.com/go/langsmith/RunService
status: translated
qualifiedName: langsmith.RunService
descriptionZh: 提供运行记录的写入、查询、修改及流式处理和共享入口。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L30
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

`RunService` 提供调用 LangChain API 的方法和子服务。

客户端会自动读取环境变量，此服务不会。请使用 [`NewRunService`](https://reference.langchain.com/go/langsmith/NewRunService) 创建服务，或使用 [`NewClient`](https://reference.langchain.com/go/langsmith/NewClient) 返回的客户端的 `Runs` 字段。

## 签名

```go
type RunService struct
```

## 字段

### `Options` {#member-Options-0}

`[]option.`[`RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到服务请求的选项。

### `Streaming` {#member-Streaming-1}

[`*RunStreamingService`](https://reference.langchain.com/go/langsmith/RunStreamingService)：处理运行记录流式操作的子服务。

### `Share` {#member-Share-2}

[`*RunShareService`](https://reference.langchain.com/go/langsmith/RunShareService)：处理运行记录共享的子服务。

## 方法

### [`New`](https://reference.langchain.com/go/langsmith/RunService/New) {#member-New-0}

```go
func (r *RunService) New(ctx context.Context, body RunNewParams, opts ...option.RequestOption) (res *RunNewResponse, err error)
```

将单条运行记录加入写入队列。

### [`Update`](https://reference.langchain.com/go/langsmith/RunService/Update) {#member-Update-1}

```go
func (r *RunService) Update(ctx context.Context, runID string, body RunUpdateParams, opts ...option.RequestOption) (res *RunUpdateResponse, err error)
```

按 ID 更新运行记录。

### [`GetURL`](https://reference.langchain.com/go/langsmith/RunService/GetURL) {#member-GetURL-2}

```go
func (r *RunService) GetURL(ctx context.Context, runID string, query RunGetURLParams, opts ...option.RequestOption) (res *RunGetURLResponse, err error)
```

返回在 LangSmith 界面中查看指定运行记录的 URL。

### [`IngestBatch`](https://reference.langchain.com/go/langsmith/RunService/IngestBatch) {#member-IngestBatch-3}

```go
func (r *RunService) IngestBatch(ctx context.Context, body RunIngestBatchParams, opts ...option.RequestOption) (res *RunIngestBatchResponse, err error)
```

通过一份 JSON 数据批量写入运行记录。

### [`QueryV1`](https://reference.langchain.com/go/langsmith/RunService/QueryV1) {#member-QueryV1-4}

```go
func (r *RunService) QueryV1(ctx context.Context, body RunQueryV1Params, opts ...option.RequestOption) (res *pagination.CursorPagination[RunSchema], err error)
```

查询运行记录。

### [`QueryV1AutoPaging`](https://reference.langchain.com/go/langsmith/RunService/QueryV1AutoPaging) {#member-QueryV1AutoPaging-5}

```go
func (r *RunService) QueryV1AutoPaging(ctx context.Context, body RunQueryV1Params, opts ...option.RequestOption) *pagination.CursorPaginationAutoPager[RunSchema]
```

查询运行记录，返回自动翻页的迭代器。

### [`QueryV2`](https://reference.langchain.com/go/langsmith/RunService/QueryV2) {#member-QueryV2-6}

```go
func (r *RunService) QueryV2(ctx context.Context, params RunQueryV2Params, opts ...option.RequestOption) (res *pagination.ItemsCursorPostPagination[Run], err error)
```

针对给定项目和起始时间范围，返回分页的运行记录。

### [`QueryV2AutoPaging`](https://reference.langchain.com/go/langsmith/RunService/QueryV2AutoPaging) {#member-QueryV2AutoPaging-7}

```go
func (r *RunService) QueryV2AutoPaging(ctx context.Context, params RunQueryV2Params, opts ...option.RequestOption) *pagination.ItemsCursorPostPaginationAutoPager[Run]
```

针对给定项目和起始时间范围查询运行记录，返回自动翻页的迭代器。

### [`GetV1`](https://reference.langchain.com/go/langsmith/RunService/GetV1) {#member-GetV1-8}

```go
func (r *RunService) GetV1(ctx context.Context, runID string, query RunGetV1Params, opts ...option.RequestOption) (res *RunSchema, err error)
```

获取一条指定的运行记录。

### [`GetV2`](https://reference.langchain.com/go/langsmith/RunService/GetV2) {#member-GetV2-9}

```go
func (r *RunService) GetV2(ctx context.Context, runID string, params RunGetV2Params, opts ...option.RequestOption) (res *Run, err error)
```

根据给定会话中的运行记录 ID 返回一条记录。

### [`Stats`](https://reference.langchain.com/go/langsmith/RunService/Stats) {#member-Stats-10}

```go
func (r *RunService) Stats(ctx context.Context, body RunStatsParams, opts ...option.RequestOption) (res *RunStatsResponseUnion, err error)
```

按照请求体中的查询条件查找全部匹配的运行记录。

### [`Update2`](https://reference.langchain.com/go/langsmith/RunService/Update2) {#member-Update2-11}

```go
func (r *RunService) Update2(ctx context.Context, runID string, body RunUpdate2Params, opts ...option.RequestOption) (res *RunUpdate2Response, err error)
```

按 ID 更新运行记录。

### [`Get`](https://reference.langchain.com/go/langsmith/RunService/Get) {#member-Get-12}

```go
func (r *RunService) Get(ctx context.Context, runID string, body RunGetParams, opts ...option.RequestOption) (res *RunSchema, err error)
```

获取一条指定的运行记录。

### [`Query`](https://reference.langchain.com/go/langsmith/RunService/Query) {#member-Query-13}

```go
func (r *RunService) Query(ctx context.Context, body RunQueryParams, opts ...option.RequestOption) (res *pagination.CursorPagination[RunSchema], err error)
```

查询运行记录。

### [`QueryAutoPaging`](https://reference.langchain.com/go/langsmith/RunService/QueryAutoPaging) {#member-QueryAutoPaging-14}

```go
func (r *RunService) QueryAutoPaging(ctx context.Context, body RunQueryParams, opts ...option.RequestOption) *pagination.CursorPaginationAutoPager[RunSchema]
```

查询运行记录，返回自动翻页的迭代器。
