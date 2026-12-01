---
title: "Client"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/Client"
status: "translated"
qualifiedName: "langsmith.Client"
descriptionZh: "LangSmith Go SDK 的客户端，集中提供各子服务和底层请求方法。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L22"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type Client struct
```

## 说明

LangSmith Go SDK 的客户端，集中提供各子服务和底层请求方法。

请用 [`NewClient`](https://reference.langchain.com/go/langsmith/NewClient) 创建客户端，避免直接实例化该结构体。构造函数会应用默认及显式传入的请求选项，并初始化下面列出的子服务。

通过 `Datasets`、`Traces` 或 `Evaluators` 等字段访问相应的 API。若要将追踪数据加入待发送队列，使用 [`CreateRun`](https://reference.langchain.com/go/langsmith/Client/CreateRun) 和 [`UpdateRun`](https://reference.langchain.com/go/langsmith/Client/UpdateRun)，并在使用完毕后调用 [`Close`](https://reference.langchain.com/go/langsmith/Client/Close)。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：客户端的请求选项，会传给各子服务。

### `Sql` {#member-Sql-1}

[`*SqlService`](https://reference.langchain.com/go/langsmith/SqlService)：执行 SQL 查询的服务。

### `ProductFeedback` {#member-ProductFeedback-2}

[`*ProductFeedbackService`](https://reference.langchain.com/go/langsmith/ProductFeedbackService)：产品反馈服务。

### `Agents` {#member-Agents-3}

[`*AgentService`](https://reference.langchain.com/go/langsmith/AgentService)：智能体服务。

### `Fleet` {#member-Fleet-4}

[`*FleetService`](https://reference.langchain.com/go/langsmith/FleetService)：LangSmith Fleet 服务。

### `Sessions` {#member-Sessions-5}

[`*SessionService`](https://reference.langchain.com/go/langsmith/SessionService)：追踪项目服务；API 中也称为 session。

### `Examples` {#member-Examples-6}

[`*ExampleService`](https://reference.langchain.com/go/langsmith/ExampleService)：访问数据集样本的服务。

### `Datasets` {#member-Datasets-7}

[`*DatasetService`](https://reference.langchain.com/go/langsmith/DatasetService)：数据集服务。

### `Runs` {#member-Runs-8}

[`*RunService`](https://reference.langchain.com/go/langsmith/RunService)：运行记录服务。

### `Threads` {#member-Threads-9}

[`*ThreadService`](https://reference.langchain.com/go/langsmith/ThreadService)：会话线程服务。

### `Charts` {#member-Charts-10}

[`*ChartService`](https://reference.langchain.com/go/langsmith/ChartService)：图表服务。

### `Traces` {#member-Traces-11}

[`*TraceService`](https://reference.langchain.com/go/langsmith/TraceService)：追踪服务。

### `AISearch` {#member-AISearch-12}

[`*AISearchService`](https://reference.langchain.com/go/langsmith/AISearchService)：AI 搜索服务。

### `Evaluators` {#member-Evaluators-13}

[`*EvaluatorService`](https://reference.langchain.com/go/langsmith/EvaluatorService)：查询运行规则及创建决策模型评估器的服务。

### `OnlineEvaluators` {#member-OnlineEvaluators-14}

[`*OnlineEvaluatorService`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorService)：管理在线评估器的服务。

### `Feedback` {#member-Feedback-15}

[`*FeedbackService`](https://reference.langchain.com/go/langsmith/FeedbackService)：反馈条目服务。

### `Public` {#member-Public-16}

[`*PublicService`](https://reference.langchain.com/go/langsmith/PublicService)：读取公开共享资源的服务。

### `AnnotationQueues` {#member-AnnotationQueues-17}

[`*AnnotationQueueService`](https://reference.langchain.com/go/langsmith/AnnotationQueueService)：标注队列服务。

### `PromptWebhooks` {#member-PromptWebhooks-18}

[`*PromptWebhookService`](https://reference.langchain.com/go/langsmith/PromptWebhookService)：提示词 Webhook 服务。

### `Info` {#member-Info-19}

[`*InfoService`](https://reference.langchain.com/go/langsmith/InfoService)：读取 API 服务信息的服务。

### `Workspaces` {#member-Workspaces-20}

[`*WorkspaceService`](https://reference.langchain.com/go/langsmith/WorkspaceService)：工作区服务。

### `Repos` {#member-Repos-21}

[`*RepoService`](https://reference.langchain.com/go/langsmith/RepoService)：提示词仓库服务。

### `Commits` {#member-Commits-22}

[`*CommitService`](https://reference.langchain.com/go/langsmith/CommitService)：提示词提交服务。

### `Settings` {#member-Settings-23}

[`*SettingService`](https://reference.langchain.com/go/langsmith/SettingService)：设置服务。

### `Issues` {#member-Issues-24}

[`*IssueService`](https://reference.langchain.com/go/langsmith/IssueService)：问题管理服务。

### `Sandboxes` {#member-Sandboxes-25}

[`*SandboxService`](https://reference.langchain.com/go/langsmith/SandboxService)：沙箱服务。

## 方法

### [`CreateRun`](https://reference.langchain.com/go/langsmith/Client/CreateRun) {#member-CreateRun-0}

```go
func (r *Client) CreateRun(run *RunCreate) error
```

将创建运行记录的操作加入 multipart 写入队列。

### [`UpdateRun`](https://reference.langchain.com/go/langsmith/Client/UpdateRun) {#member-UpdateRun-1}

```go
func (r *Client) UpdateRun(run *RunUpdate) error
```

将更新运行记录的操作加入 multipart 写入队列。

### [`Close`](https://reference.langchain.com/go/langsmith/Client/Close) {#member-Close-2}

```go
func (r *Client) Close()
```

处理待发送的追踪操作并停止后台 goroutine。

### [`Execute`](https://reference.langchain.com/go/langsmith/Client/Execute) {#member-Execute-3}

```go
func (r *Client) Execute(ctx context.Context, method string, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

用现有客户端配置发送自定义 HTTP 请求。

### [`Get`](https://reference.langchain.com/go/langsmith/Client/Get) {#member-Get-4}

```go
func (r *Client) Get(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

使用客户端配置发送 HTTP GET 请求。

### [`Post`](https://reference.langchain.com/go/langsmith/Client/Post) {#member-Post-5}

```go
func (r *Client) Post(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

使用客户端配置发送 HTTP POST 请求。

### [`Put`](https://reference.langchain.com/go/langsmith/Client/Put) {#member-Put-6}

```go
func (r *Client) Put(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

使用客户端配置发送 HTTP PUT 请求。

### [`Patch`](https://reference.langchain.com/go/langsmith/Client/Patch) {#member-Patch-7}

```go
func (r *Client) Patch(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

使用客户端配置发送 HTTP PATCH 请求。

### [`Delete`](https://reference.langchain.com/go/langsmith/Client/Delete) {#member-Delete-8}

```go
func (r *Client) Delete(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

使用客户端配置发送 HTTP DELETE 请求。

## 在相关文档中的用法 {#related-docs}

- [使用预签名 URL 收集反馈](https://docs.langchain.com/langsmith/presigned-feedback-tokens)
- [部署](https://docs.langchain.com/oss/javascript/langgraph/deploy)
- [上线生产环境](https://docs.langchain.com/oss/javascript/deepagents/going-to-production)
- [审查评估器评分](https://docs.langchain.com/langsmith/audit-evaluator-scores)
- [智能体服务器反馈](https://docs.langchain.com/langsmith/agent-server-feedback)
