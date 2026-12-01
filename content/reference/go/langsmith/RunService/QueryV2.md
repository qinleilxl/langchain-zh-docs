---
title: QueryV2
kind: method
source: https://reference.langchain.com/go/langsmith/RunService/QueryV2
status: translated
qualifiedName: langsmith.RunService.QueryV2
descriptionZh: 使用筛选条件和游标分页查询项目中的运行。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/run.go#L141
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

按给定项目和运行开始时间（`start_time`）的上下界分页查询运行记录。支持筛选条件和游标分页，可通过 `selects` 指定返回字段。

`ai_search` 不能与 `sem_filter` 同时使用。启用完整 AI 搜索后，`ai_search` 将自然语言转换为查询筛选条件和时间范围，不能与显式筛选表达式结合使用。未启用完整 AI 搜索时，`ai_search` 沿用旧版仅语义匹配行为。要同时使用纯语义匹配和结构化筛选，请使用 `sem_filter`。

AI 搜索需要组织同意。需要语义匹配时，必须发送 `Accept: text/event-stream`，否则请求返回 HTTP 406。如果部署将查询转发给 v1 后端，AI 搜索不可用，请求返回 HTTP 501。自托管部署需要 LangSmith `v0.16` 或更高版本。

## 签名

```go
func (r *RunService) QueryV2(ctx context.Context, params RunQueryV2Params, opts ...option.RequestOption) (res *pagination.ItemsCursorPostPagination[Run], err error)
```

## 参数

- `ctx`（`context.Context`）：请求上下文，用于取消请求和传递截止时间。
- `params`（`RunQueryV2Params`）：结构化查询参数。`ProjectIDs` 和 `ReferenceDatasetID` 必须且只能填写一个。`MinStartTime` 与 `MaxStartTime` 指定开始时间范围；`Selects` 省略时仅返回 `id`。如需设置 `Accept` 请求标头，可使用该结构的 `Accept` 字段。
- `opts`（`...option.RequestOption`）：可选的单次请求配置，在服务级选项之后应用。

## 请求

发送 `POST /api/v2/runs/query`。如果手动分页，应原样传回上一页响应的 `next_cursor`，不解析或修改它。

## 返回值

成功时返回一页 `Run`，失败时通过 `err` 返回错误。要逐条遍历各页，可使用 [`QueryV2AutoPaging`](https://reference.langchain.com/go/langsmith/RunService/QueryV2AutoPaging)。

所属服务：[`RunService`](https://reference.langchain.com/go/langsmith/RunService)。
