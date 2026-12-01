---
title: QueryV1
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/QueryV1
status: translated
qualifiedName: langsmith.RunService.QueryV1
descriptionZh: 调用已弃用的 v1 接口，按游标分页查询运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L101
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

通过 v1 接口查询运行。

**已弃用。** 请迁移到 [`QueryV2`](https://reference.langchain.com/go/langsmith/RunService/QueryV2)，该方法调用 `/api/v2/runs/query`。上游注明将于 2027 年 1 月 31 日之后移除旧接口。详见[运行查询迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-query-runs#runs-query)。

## 签名

```go
func (r *RunService) QueryV1(ctx context.Context, body RunQueryV1Params, opts ...option.RequestOption) (res *pagination.CursorPagination[RunSchema], err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `body`（`RunQueryV1Params`）：v1 查询条件，包括会话、跟踪、筛选表达式、游标和返回字段等。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `POST /api/v1/runs/query`。按 `Trace` 指定跟踪 ID 时，一次响应返回该跟踪下的所有运行，且不应用 `Limit` 或游标分页。

## 返回值

成功时返回一页 `RunSchema` 及用于继续分页的游标信息。请求失败时通过 `err` 返回错误。要逐条遍历各页，可使用 [`QueryV1AutoPaging`](https://reference.langchain.com/go/langsmith/RunService/QueryV1AutoPaging)。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
