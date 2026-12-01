---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy"
title: "SSRFPolicy"
qualifiedName: "langchain_core._security._policy.SSRFPolicy"
descriptionZh: "定义哪些 URL 和 IP 地址符合 SSRF 防护要求的不可变策略。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L103"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

定义哪些 URL 和 IP 地址符合 SSRF 防护要求的不可变策略。

## 签名 {#signature}

~~~python
SSRFPolicy(
    allowed_schemes: frozenset[str] = frozenset({'http', 'https'}),
    block_private_ips: bool = True,
    block_localhost: bool = True,
    block_cloud_metadata: bool = True,
    block_k8s_internal: bool = True,
    allowed_hosts: frozenset[str] = frozenset(),
    additional_blocked_cidrs: tuple[ipaddress.IPv4Network | ipaddress.IPv6Network, ...] = (),
)
~~~

这是一个冻结的数据类。各验证函数及受保护的 HTTP 传输层根据这些字段判断目标是否允许访问。库默认使用 [`DEFAULT_SSRF_POLICY`](https://reference.langchain.com/python/langchain-core/_security/_policy/DEFAULT_SSRF_POLICY)。

## 构造参数与字段 {#constructors}

- [`allowed_schemes`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/allowed_schemes)（`frozenset[str]`）：允许的 URL 协议方案集合。
- [`block_private_ips`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_private_ips)（`bool`）：控制策略是否阻止私有 IP 地址。
- [`block_localhost`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_localhost)（`bool`）：控制策略是否阻止本机地址。
- [`block_cloud_metadata`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_cloud_metadata)（`bool`）：控制策略是否阻止访问云环境的元数据服务。
- [`block_k8s_internal`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_k8s_internal)（`bool`）：控制策略是否阻止 Kubernetes 集群内部目标。
- [`allowed_hosts`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/allowed_hosts)（`frozenset[str]`）：明确列为允许访问的主机名集合。
- [`additional_blocked_cidrs`](https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/additional_blocked_cidrs)（`tuple[ipaddress.IPv4Network | ipaddress.IPv6Network, ...]`）：要额外拦截的 IPv4 或 IPv6 网段。
