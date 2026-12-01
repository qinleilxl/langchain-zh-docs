---
title: GetV2
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/GetV2
status: translated
qualifiedName: langsmith.RunService.GetV2
descriptionZh: 按运行 ID 和项目读取运行，并选择返回字段。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L200
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

在给定会话中按 ID 读取一条运行。通过可重复的 `selects` 查询参数指定返回字段。自托管部署需要 LangSmith `v0.16` 或更高版本。

## 签名

```go
func (r *RunService) GetV2(ctx context.Context, runID string, params RunGetV2Params, opts ...option.RequestOption) (res *Run, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要读取的运行 ID。
- `params`（`RunGetV2Params`）：`ProjectID` 必填，是运行所在追踪项目的 UUID。`Selects` 省略时仅返回 `id`；可选的 `StartTime`（RFC 3339）有助于加快读取。还可以用 `Accept` 字段设置相应的请求标头。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `GET /api/v2/runs/{run_id}`。如果 `runID` 为空，SDK 直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*Run`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
