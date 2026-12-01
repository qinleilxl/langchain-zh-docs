---
title: "Google speech-to-text audio transcripts integration"
titleZh: "Google Speech-to-Text 音频转写加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_speech_to_text"
status: "translated"
descriptionZh: "使用 Google Speech-to-Text 音频转写加载器将转写文本载入文档。"
integration:
  name: Google speech-to-text audio transcripts
  pypi: langchain-google-community
---

# Google Speech-to-Text 音频转写加载器集成


`SpeechToTextLoader` 通过 [Google Cloud Speech-to-Text API](https://cloud.google.com/speech-to-text) 转写音频文件，然后将转写文本加载到文档里。

使用它需要安装 `google-cloud-speech` Python 软件包，并准备一个[已启用 Speech-to-Text API 的 Google Cloud 项目](https://cloud.google.com/speech-to-text/v2/docs/transcribe-client-libraries#before_you_begin)。

- [将大模型的能力引入 Google Cloud Speech API](https://cloud.google.com/blog/products/ai-machine-learning/bringing-power-large-models-google-clouds-speech-api)

## 安装与配置 {#installation-&-setup}

首先安装 `google-cloud-speech` Python 软件包。

更多信息见 [Speech-to-Text 客户端库](https://cloud.google.com/speech-to-text/v2/docs/libraries)。

按照 Google Cloud 文档中的[快速入门指南](https://cloud.google.com/speech-to-text/v2/docs/sync-recognize)创建项目并启用 API。

```python
pip install -qU langchain-google-community[speech]
```

## 示例 {#example}

`SpeechToTextLoader` 必须接收 `project_id` 和 `file_path` 参数。音频文件可使用 Google Cloud Storage URI（`gs://...`）或本地文件路径。

该加载器仅支持同步请求，每个音频文件受[时长 60 秒或体积 10 MB 的限制](https://cloud.google.com/speech-to-text/v2/docs/sync-recognize#:~:text=60%20seconds%20and/or%2010%20MB)。

```python
from langchain_google_community import SpeechToTextLoader

project_id = "<PROJECT_ID>"
file_path = "gs://cloud-samples-data/speech/audio.flac"
# or a local file path: file_path = "./audio.wav"

loader = SpeechToTextLoader(project_id=project_id, file_path=file_path)

docs = loader.load()
```

注意：调用 `loader.load()` 会一直阻塞到转写完成。

转写文本存储在 `page_content` 中：

```python
docs[0].page_content
```

```
"How old is the Brooklyn Bridge?"
```

`metadata` 包含完整的 JSON 响应，可获取更多元数据：

```python
docs[0].metadata
```

```json
{
  'language_code': 'en-US',
  'result_end_offset': datetime.timedelta(seconds=1)
}
```

## 识别配置 {#recognition-config}

可通过 `config` 参数使用其他语音识别模型并启用特定功能。

有关自定义配置的方法，请参阅 [Speech-to-Text 识别器文档](https://cloud.google.com/speech-to-text/v2/docs/recognizers)和 [`RecognizeRequest` API 参考](https://cloud.google.com/python/docs/reference/speech/latest/google.cloud.speech_v2.types.RecognizeRequest)。

未指定 `config` 时，会自动选用以下设置：

- 模型：[Chirp 通用语音模型](https://cloud.google.com/speech-to-text/v2/docs/chirp-model)
- 语言：`en-US`
- 音频编码：自动检测
- 自动标点：已启用

```python
from google.cloud.speech_v2 import (
    AutoDetectDecodingConfig,
    RecognitionConfig,
    RecognitionFeatures,
)
from langchain_google_community import SpeechToTextLoader

project_id = "<PROJECT_ID>"
location = "global"
recognizer_id = "<RECOGNIZER_ID>"
file_path = "./audio.wav"

config = RecognitionConfig(
    auto_decoding_config=AutoDetectDecodingConfig(),
    language_codes=["en-US"],
    model="long",
    features=RecognitionFeatures(
        enable_automatic_punctuation=False,
        profanity_filter=True,
        enable_spoken_punctuation=True,
        enable_spoken_emojis=True,
    ),
)

loader = SpeechToTextLoader(
    project_id=project_id,
    location=location,
    recognizer_id=recognizer_id,
    file_path=file_path,
    config=config,
)
```
