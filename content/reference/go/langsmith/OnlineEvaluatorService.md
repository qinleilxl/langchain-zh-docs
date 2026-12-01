---
title: "OnlineEvaluatorService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService"
descriptionZh: "管理当前工作区的在线评估器，并查询其支出。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L27"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type OnlineEvaluatorService struct
```

## 说明

管理当前工作区的在线评估器，并查询其支出。

请通过客户端下的相应字段使用该服务，或调用 [`NewOnlineEvaluatorService`](https://reference.langchain.com/go/langsmith/NewOnlineEvaluatorService) 单独创建。与客户端不同，单独创建的服务不会自动读取环境变量，不应直接实例化该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务所发请求的请求选项。

## 方法

### [`New`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/New) {#member-New-0}

```go
func (r *OnlineEvaluatorService) New(ctx context.Context, body OnlineEvaluatorNewParams, opts ...option.RequestOption) (res *CreateOnlineEvaluatorResponse, err error)
```

为当前工作区创建 LLM 评估器或代码评估器。

### [`Get`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Get) {#member-Get-1}

```go
func (r *OnlineEvaluatorService) Get(ctx context.Context, evaluatorID string, opts ...option.RequestOption) (res *OnlineEvaluator, err error)
```

按评估器 ID 获取单个在线评估器。

### [`Update`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Update) {#member-Update-2}

```go
func (r *OnlineEvaluatorService) Update(ctx context.Context, evaluatorID string, body OnlineEvaluatorUpdateParams, opts ...option.RequestOption) (res *UpdateOnlineEvaluatorResponse, err error)
```

更新现有在线评估器的名称、LLM 配置或代码配置。

### [`List`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/List) {#member-List-3}

```go
func (r *OnlineEvaluatorService) List(ctx context.Context, query OnlineEvaluatorListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationOnlineEvaluators[OnlineEvaluator], err error)
```

按偏移量分页列出当前工作区的在线评估器。

### [`ListAutoPaging`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/ListAutoPaging) {#member-ListAutoPaging-4}

```go
func (r *OnlineEvaluatorService) ListAutoPaging(ctx context.Context, query OnlineEvaluatorListParams, opts ...option.RequestOption) *pagination.OffsetPaginationOnlineEvaluatorsAutoPager[OnlineEvaluator]
```

自动翻页遍历工作区的在线评估器。

### [`Delete`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Delete) {#member-Delete-5}

```go
func (r *OnlineEvaluatorService) Delete(ctx context.Context, evaluatorID string, body OnlineEvaluatorDeleteParams, opts ...option.RequestOption) (err error)
```

按 ID 删除在线评估器。

### [`BulkDelete`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/BulkDelete) {#member-BulkDelete-6}

```go
func (r *OnlineEvaluatorService) BulkDelete(ctx context.Context, body OnlineEvaluatorBulkDeleteParams, opts ...option.RequestOption) (res *BulkDeleteEvaluatorsResponse, err error)
```

按 ID 批量删除在线评估器。

### [`Spend`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Spend) {#member-Spend-7}

```go
func (r *OnlineEvaluatorService) Spend(ctx context.Context, query OnlineEvaluatorSpendParams, opts ...option.RequestOption) (res *GetOnlineEvaluatorSpendResponse, err error)
```

返回指定 7 天内在线 LLM 评估器的每日支出。
