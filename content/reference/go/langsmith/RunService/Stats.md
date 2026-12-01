---
title: Stats
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/Stats
status: translated
qualifiedName: langsmith.RunService.Stats
descriptionZh: 查询符合请求体条件的运行统计。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L215
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按请求体中的查询条件匹配运行并获取统计结果。

## 签名

```go
func (r *RunService) Stats(ctx context.Context, body RunStatsParams, opts ...option.RequestOption) (res *RunStatsResponseUnion, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `body`（`RunStatsParams`）：运行统计查询，通过 `RunStatsQueryParams` 提供。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `POST /api/v1/runs/stats`。SDK 将 `RunStatsParams.RunStatsQueryParams` 编码为顶层 JSON 对象。

## 返回值

成功时返回 `*RunStatsResponseUnion`，解引用后，联合值的具体类型是 `RunStatsResponseRunStats` 或 `RunStatsResponseMap`。失败时返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
