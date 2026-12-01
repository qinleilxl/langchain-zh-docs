---
title: QueryAutoPaging
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/QueryAutoPaging
status: translated
qualifiedName: langsmith.RunService.QueryAutoPaging
descriptionZh: 自动遍历兼容的 v1 运行查询结果。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L271
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

查询运行并自动获取后续页。

## 签名

```go
func (r *RunService) QueryAutoPaging(ctx context.Context, body RunQueryParams, opts ...option.RequestOption) *pagination.CursorPaginationAutoPager[RunSchema]
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `body`（`RunQueryParams`）：与 `Query` 相同的 v1 查询条件。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

调用 [`Query`](https://reference.langchain.com/go/langsmith/RunService/Query) 获取第一页，其目标为 `POST /api/v1/runs/query`。按 `Trace` 指定跟踪 ID 时，一次响应返回该跟踪下的所有运行，且不应用 `Limit` 或游标分页。

## 返回值

返回以 `RunSchema` 为条目类型的自动分页器。用 `Next()` 推进，用 `Current()` 读取当前条目，并用 `Err()` 检查首次请求或后续分页中的错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
