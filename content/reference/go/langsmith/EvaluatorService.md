---
title: "EvaluatorService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/EvaluatorService"
status: "translated"
qualifiedName: "langsmith.EvaluatorService"
descriptionZh: "提供查找运行规则及创建决策模型评估器的方法。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L26"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type EvaluatorService struct
```

## 说明

提供查找运行规则及创建决策模型评估器的方法。

请通过客户端下的相应字段使用该服务，或调用 [`NewEvaluatorService`](https://reference.langchain.com/go/langsmith/NewEvaluatorService) 单独创建。与客户端不同，单独创建的服务不会自动读取环境变量，不应直接实例化该结构体。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务所发请求的请求选项。

## 方法

### [`List`](https://reference.langchain.com/go/langsmith/EvaluatorService/List) {#member-List-0}

```go
func (r *EvaluatorService) List(ctx context.Context, query EvaluatorListParams, opts ...option.RequestOption) (res *[]Evaluator, err error)
```

列出运行规则。

### [`NewDecisionModel`](https://reference.langchain.com/go/langsmith/EvaluatorService/NewDecisionModel) {#member-NewDecisionModel-1}

```go
func (r *EvaluatorService) NewDecisionModel(ctx context.Context, body EvaluatorNewDecisionModelParams, opts ...option.RequestOption) (res *Evaluator, err error)
```

创建决策模型评估器并关联到项目或数据集。

### [`ListV2`](https://reference.langchain.com/go/langsmith/EvaluatorService/ListV2) {#member-ListV2-2}

```go
func (r *EvaluatorService) ListV2(ctx context.Context, query EvaluatorListV2Params, opts ...option.RequestOption) (res *pagination.ItemsCursorGetPagination[Rule], err error)
```

按游标分页列出工作区运行规则。

### [`ListV2AutoPaging`](https://reference.langchain.com/go/langsmith/EvaluatorService/ListV2AutoPaging) {#member-ListV2AutoPaging-3}

```go
func (r *EvaluatorService) ListV2AutoPaging(ctx context.Context, query EvaluatorListV2Params, opts ...option.RequestOption) *pagination.ItemsCursorGetPaginationAutoPager[Rule]
```

列出工作区运行规则并自动请求后续页。
