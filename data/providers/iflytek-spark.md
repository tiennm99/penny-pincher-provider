---
name: iFlytek Spark
url: https://xinghuo.xfyun.cn/sparkapi
summary: Chinese AI company with a small, older Spark Lite chat model that is free over an OpenAI-style API
free:
  - kind: ongoing
    url: https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html
    quota: Total cap not published; 8K input and 4K output tokens per request
    requires: [account, phone, real-name-id, unknown]
    access: any
    models: [other]
    modelId: lite
    catch: Lite is a lightweight model with a short context, and request rate limits are not published.
    mainlandChina: true
api:
  openai: https://spark-api-open.xf-yun.com/v1
sources:
  - https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html
  - https://xinghuo.xfyun.cn/sparkapi
  - https://www.xfyun.cn/doc/platform/quickguide.html
  - https://www.xfyun.cn/doc/authentication/authentication.html
checked: 2026-12-23
---

讯飞星火. Get the `APIPassword` for the Lite version from the console and send it as `Authorization: Bearer <APIPassword>`. Each
Spark version has its own password.

Calls are throttled by requests per second and by concurrency. Third-party reports say 2 requests a second with no token cap;
iFlytek does not publish either number.

### Real-name check

Plan on individual real-name verification. The platform guide says it is required before formal commercial use and before
buying services, while unverified accounts can create one app for testing.

### Other free models

The Spark page also marks two small models as free on its MaaS platform: Spark-X2.6-1.7B (free) and Spark-X2.6-4B (free for a
limited time). Their limits are not shown there.
