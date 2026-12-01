---
title: "autoPlay"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/autoPlay"
descriptionZh: "PCM 策略收到首批字节后开始播放；元素策略等到 Blob 准备好再开始。"
status: "translated"
qualifiedName: "@langchain/react/UseAudioPlayerOptions/autoPlay"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L38"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# autoPlay

所属类型：[`UseAudioPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions#member-autoPlay-0)。

PCM 策略收到首批字节后开始播放；元素策略等到 Blob 准备好再开始。自动播放受到浏览器策略约束。若用户尚未和页面互动，底层 `play()` 调用可能被拒绝，Hook 会进入 `"error"` 并附带说明。

## 签名 {#signature}

```javascript
autoPlay: boolean
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-audio-player.ts#L38)。
