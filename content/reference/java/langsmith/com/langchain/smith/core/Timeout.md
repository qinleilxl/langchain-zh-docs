---
title: Timeout
kind: class
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout
status: translated
qualifiedName: com.langchain.smith.core.Timeout
descriptionZh: 配置一次 HTTP 调用中建立连接、读写数据和完成整个调用的时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/Timeout.kt#L10
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

配置一次 HTTP 调用中建立连接、读写数据和完成整个调用的时限。

## 签名

```java
public class Timeout
```

## 方法

### 公开方法

##### [`connect`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/connect) {#member-connect-0}

`public Duration connect();`

建立主机连接所允许的最长时间。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

##### [`read`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/read) {#member-read-1}

`public Duration read();`

接收服务端响应时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。

##### [`write`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/write) {#member-write-2}

`public Duration write();`

向服务端发送请求时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。

##### [`request`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/request) {#member-request-3}

`public Duration request();`

单次 HTTP 调用的总时限，包括 DNS 解析、连接、写入请求正文、服务器处理和读取响应正文，不含重试。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

##### [`toBuilder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/toBuilder) {#member-toBuilder-4}

`public Builder toBuilder();`

返回根据当前配置初始化的可修改构建器。

##### [`default`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/default) {#member-default-5}

`public static Timeout default();`

返回使用默认时限的超时配置。

##### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/builder) {#member-builder-6}

`public static Builder builder();`

返回用于构造该类型的可修改构建器。

### 构建器方法

##### `connect` {#member-connect-7}

`public Builder connect(Duration connect);`

设置时限。建立主机连接所允许的最长时间。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

##### `connect` {#member-connect-8}

`public Builder connect(Optional<Duration> connect);`

设置时限。建立主机连接所允许的最长时间。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。空的 `Optional` 等同于传入 `null`。

##### `read` {#member-read-9}

`public Builder read(Duration read);`

设置时限。接收服务端响应时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。

##### `read` {#member-read-10}

`public Builder read(Optional<Duration> read);`

设置时限。接收服务端响应时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。空的 `Optional` 等同于传入 `null`。

##### `write` {#member-write-11}

`public Builder write(Duration write);`

设置时限。向服务端发送请求时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。

##### `write` {#member-write-12}

`public Builder write(Optional<Duration> write);`

设置时限。向服务端发送请求时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。空的 `Optional` 等同于传入 `null`。

##### `request` {#member-request-13}

`public Builder request(Duration request);`

设置时限。单次 HTTP 调用的总时限，包括 DNS 解析、连接、写入请求正文、服务器处理和读取响应正文，不含重试。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

##### `request` {#member-request-14}

`public Builder request(Optional<Duration> request);`

设置时限。单次 HTTP 调用的总时限，包括 DNS 解析、连接、写入请求正文、服务器处理和读取响应正文，不含重试。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。空的 `Optional` 等同于传入 `null`。

##### [`build`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/build) {#member-build-15}

`public Timeout build();`

构建实例。随后修改构建器，不会改变已经返回的实例。

### 公开方法

##### `equals` {#member-equals-16}

`public boolean equals(Object other);`

比较两个超时配置中保存的各阶段时限。

##### `hashCode` {#member-hashCode-17}

`public int hashCode();`

根据保存的各阶段时限计算哈希值。

##### `toString` {#member-toString-18}

`public String toString();`

返回包含各阶段时限的文本表示。
