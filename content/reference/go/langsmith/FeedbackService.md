---
title: "FeedbackService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/FeedbackService"
status: "translated"
qualifiedName: "langsmith.FeedbackService"
descriptionZh: "创建、查看、更新、列出和删除反馈条目。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L31"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type FeedbackService struct
```

## 说明

创建、查看、更新、列出和删除反馈条目。

请通过客户端下的相应字段使用该服务，或调用 [`NewFeedbackService`](https://reference.langchain.com/go/langsmith/NewFeedbackService) 单独创建。与客户端不同，单独创建的服务不会自动读取环境变量，不应直接实例化该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务所发请求的请求选项。

### `Tokens` {#member-Tokens-1}

[`*FeedbackTokenService`](https://reference.langchain.com/go/langsmith/FeedbackTokenService)：管理反馈令牌的子服务。

### `Configs` {#member-Configs-2}

[`*FeedbackConfigService`](https://reference.langchain.com/go/langsmith/FeedbackConfigService)：管理反馈配置的子服务。

## 方法

### [`New`](https://reference.langchain.com/go/langsmith/FeedbackService/New) {#member-New-0}

```go
func (r *FeedbackService) New(ctx context.Context, body FeedbackNewParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

创建一条反馈记录。

### [`Get`](https://reference.langchain.com/go/langsmith/FeedbackService/Get) {#member-Get-1}

```go
func (r *FeedbackService) Get(ctx context.Context, feedbackID string, query FeedbackGetParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

按 ID 获取一条反馈。

### [`Update`](https://reference.langchain.com/go/langsmith/FeedbackService/Update) {#member-Update-2}

```go
func (r *FeedbackService) Update(ctx context.Context, feedbackID string, body FeedbackUpdateParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

用修改后的内容替换已有反馈。

### [`List`](https://reference.langchain.com/go/langsmith/FeedbackService/List) {#member-List-3}

```go
func (r *FeedbackService) List(ctx context.Context, query FeedbackListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[FeedbackSchema], err error)
```

按查询参数分页列出反馈。

### [`ListAutoPaging`](https://reference.langchain.com/go/langsmith/FeedbackService/ListAutoPaging) {#member-ListAutoPaging-4}

```go
func (r *FeedbackService) ListAutoPaging(ctx context.Context, query FeedbackListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[FeedbackSchema]
```

按查询参数自动分页遍历反馈。

### [`Delete`](https://reference.langchain.com/go/langsmith/FeedbackService/Delete) {#member-Delete-5}

```go
func (r *FeedbackService) Delete(ctx context.Context, feedbackID string, opts ...option.RequestOption) (res *FeedbackDeleteResponse, err error)
```

按 ID 删除反馈条目。
