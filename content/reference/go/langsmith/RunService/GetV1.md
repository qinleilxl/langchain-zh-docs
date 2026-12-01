---
title: GetV1
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/GetV1
status: translated
qualifiedName: langsmith.RunService.GetV1
descriptionZh: 通过已弃用的 v1 接口读取一条运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L185
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按 ID 读取指定运行。

**已弃用。** 请迁移到 [`GetV2`](https://reference.langchain.com/go/langsmith/RunService/GetV2)。上游弃用说明中的替代接口名为 `RetrieveV2`，在此 Go SDK 版本中方法名为 `GetV2`，调用 `/api/v2/runs/{run_id}`。上游注明将于 2027 年 1 月 31 日之后移除旧接口。详见[运行读取迁移指南](https://docs.langchain.com/langsmith/smithdb-sdk-migration-runs#runs-retrieve)。

## 签名

```go
func (r *RunService) GetV1(ctx context.Context, runID string, query RunGetV1Params, opts ...option.RequestOption) (res *RunSchema, err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `runID`（`string`）：要读取的运行 ID。
- `query`（`RunGetV1Params`）：读取 v1 运行时的可选查询参数，可指定 `SessionID`、`StartTime`，或用 `ExcludeS3StoredAttributes`、`ExcludeSerialized`、`IncludeMessages` 控制返回内容。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `GET /api/v1/runs/{run_id}`。如果 `runID` 为空，SDK 直接返回 `missing required run_id parameter`。

## 返回值

成功时返回 `*RunSchema`。失败时通过 `err` 返回错误。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
