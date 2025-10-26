# 基础设施文档

## 基础设施清单

- Github 托管代码
- Vercel 构建部署，只有 main 分支可以部署 production，preview 已经关闭部署
- AliCloud 域名（付费） + DNS 托管（付费），DNS 后续可考虑迁移到 Cloudflare
- improvmx 负责邮件转发, 联系邮箱为 contact@ultrahub.run

## 基础设施优化

- DNS 解析：AliCloud DNS 目前看海外情况不理想，转 Cloudflare
- image 采用了 next 内置 Image 的优化，有收费的可能
