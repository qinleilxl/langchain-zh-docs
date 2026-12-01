---
title: "Close"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/Client/Close"
status: "translated"
qualifiedName: "langsmith.Client.Close"
descriptionZh: "处理待发送的追踪操作并停止后台 goroutine。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L190"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *Client) Close()
```

## 说明

处理待发送的追踪操作并停止后台 goroutine。

请在不再使用客户端前调用此方法，以便处理仍在队列中的追踪数据。可以重复调用；如果客户端从未使用追踪功能，则没有后台追踪任务需要停止。关闭后不要再用同一客户端提交追踪操作。
