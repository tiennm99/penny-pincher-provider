---
name: Amazon Bedrock
url: https://aws.amazon.com/free/
summary: AWS model API; new AWS customers get credits that can be spent on it
free:
  - kind: trial
    quota: $100 in AWS credits, up to $100 more for setup tasks, for 6 months
    requires: [account]
    access: any
    models: [deepseek, glm, kimi, qwen, minimax, gpt-oss, llama, mistral, nemotron, gemma, grok, other]
    training: never
    catch: Only if you never had an AWS account. Claude is sold through AWS Marketplace and needs a payment method.
api:
  openai: https://bedrock-mantle.us-east-1.api.aws/v1
sources:
  - https://aws.amazon.com/free/
  - https://aws.amazon.com/free/free-tier-faqs/
  - https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html
  - https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
  - https://aws.amazon.com/bedrock/faqs/
checked: 2026-12-23
changes:
  - date: 2026-12-23
    kind: added
    note: Added to the list
---

The credits are for all of AWS, and Amazon Bedrock is listed as available on both the Free and the Paid plan. AWS says a payment
method is not required for most new customers, but it may ask for one to verify your identity.

The Free plan ends after 6 months or when the credits run out, whichever comes first. AWS then closes the account and deletes its
data 90 days later unless you upgrade. You are not charged on the Free plan.

### Which models

Models from Amazon, DeepSeek, Google, Meta, MiniMax, Mistral AI, Moonshot AI, NVIDIA, Qwen, xAI and Z.AI, plus OpenAI's gpt-oss,
are not sold through AWS Marketplace. Models that are, such as Claude, need a valid payment method for Marketplace purchases. AWS
does not publish a list of the Bedrock models the free credits cover, so check your bill after a small test.

The API address depends on the region; the one shown is for US East (N. Virginia).
