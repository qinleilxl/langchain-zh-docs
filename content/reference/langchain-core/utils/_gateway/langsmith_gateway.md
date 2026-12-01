---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/_gateway/langsmith_gateway"
title: "langsmith_gateway"
qualifiedName: "langchain_core.utils._gateway.langsmith_gateway"
descriptionZh: "让在当前上下文中构造的聊天模型经由 LangSmith 网关发送请求。"
version: "1.8.1"
since: "1.8"
status: "translated"
sourceDate: "2026-11-17"
codeSource: "https://github.com/langchain-ai/langchain/blob/ea17e48f0a4336c920394fd029de99f1568b4c38/libs/core/langchain_core/utils/_gateway.py#L56"
licenseSource: "https://github.com/langchain-ai/langchain/blob/ea17e48f0a4336c920394fd029de99f1568b4c38/libs/core/LICENSE"
---

把在当前上下文中创建的聊天模型请求转发到 LangSmith 网关。

环境变量 `LANGSMITH_GATEWAY` 对整个进程生效；这个上下文管理器只对当前上下文生效，例如当前线程或 asyncio 任务。因此，服务器可以只把部分请求交给网关处理。

网关配置在构造模型时解析。应把**构造模型**的代码放在 `with` 块中（例如通过 `load()` 加载序列化模型），而不是只把调用模型的代码放进去。

上下文生效期间，网关的 URL 和密钥优先于传给模型或在环境变量中设置的基础 URL 和 API 密钥。这样，加载不受信任的序列化模型时，即使模型配置了其他主机，网关密钥也不会被发送到该主机，模型也不会因此绕过网关。这条保证针对网关路由和密钥，不代表任意序列化内容都可以安全加载。

## 签名 {#signature}

~~~python
langsmith_gateway(
    *,
    api_key: str | SecretStr,
    base_url: str = _LANGSMITH_GATEWAY_DEFAULT_BASE,
) -> Iterator[None]
~~~

## 参数 {#parameters}

- `api_key`（`str | SecretStr`，必填）：用于向网关进行身份验证的 API 密钥。
- `base_url`（`str`，可选）：网关的基础 URL，默认值为 `_LANGSMITH_GATEWAY_DEFAULT_BASE`（`https://gateway.smith.langchain.com`）。系统会根据模型所属的提供商附加相应路径。

## 产出值 {#yields}

`None`。进入上下文时启用网关覆盖配置，退出时恢复进入前的配置。

## 异常 {#raises}

- `ValueError`：`api_key` 为空，或 `base_url` 不是带主机的 HTTP(S) URL。
