---
title: GetURL
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/GetURL
status: translated
qualifiedName: langsmith.RunService.GetURL
descriptionZh: 获取在 LangSmith 界面中查看指定运行的网址。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L74
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

返回用于在 LangSmith 界面中查看指定运行的网址。请求必须提供该运行的 `project_id` 和 `trace_id`，可以省略 `start_time`。自托管部署需要 LangSmith `v0.16` 或更高版本。

## 签名

```go
func (r *RunService) GetURL(ctx context.Context, runID string, query RunGetURLParams, opts ...option.RequestOption) (res *RunGetURLResponse, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要在界面中查看的运行 ID。
- `query`（`RunGetURLParams`）：查询参数：`ProjectID` 和 `TraceID` 分别是项目（会话）和跟踪的 UUID；`StartTime` 是可选的 RFC 3339 时间。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `GET /api/v2/runs/{run_id}/url`。如果 `runID` 为空，SDK 直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*RunGetURLResponse`，网址位于 `URL` 字段。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
