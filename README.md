# 德途 Deutschweg

[打开德途](https://jojo666.cc.cd/) · [备用入口](https://www.jojo666.cc.cd/)

本站为中文使用者提供德语学习、跟读、考试练习、大学与职业教育筛选、签证和生活工具。

## 发布方式

此仓库管理公开前端和学习素材。生产分支为 `main`，Cloudflare Workers Builds 执行 `npx wrangler deploy`。配置文件中的构建命令先运行类型检查、词库与试题校验，再将首屏内容、样式与客户端代码打包。构建失败时保留上次成功的版本。正式站根据发布包的版本提供新版界面。用户登录、学习档案和外部数据刷新由正式站的服务端处理，分别部署。

## 本地检查

使用 Node.js 24、npm 和 Git。先运行 `npm ci`，再运行 `npm run build`。版本标识来自当前提交。测试使用公开常量和示例数据。

- 修改页面与交互时编辑 `app/` 下的组件和样式。
- 更新词条时同步校验 `app/tracks.json` 和 `public/de` 的音频。
- 在提交前检查 `git diff --stat`。勿提交用户数据、授权信息、数据库导出文件或构建缓存。
- 需回退时使用 `git revert` 创建恢复提交，保留历史。

所有图片均为示意场景。听力课程分为真人原声和合成示范。练习为原创短测。申请和办理事项请核对相应机构最新原文。

## 真人原声与词典

[真人例句库](https://jojo666.cc.cd/#reader)收录了 150 条真人录音，分为 25 组。其他 15 组为合成示范。每句的原文、作者、录音者、录音编号和文件校验值见 [spoken-source.json](app/spoken-source.json)，对照翻译见 [dialogues.ts](app/dialogues.ts)。保留了未修改的录音，新增简体中文翻译、时间轴波形和练习题。

- [Tatoeba](https://tatoeba.org/) 德语原句按 [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/) 使用。原句链接为 https://tatoeba.org/en/sentences/show/ 加句子编号。
- 录音由 [MisterTrouser](https://tatoeba.org/en/user/profile/MisterTrouser) 和 [Yeti](https://tatoeba.org/en/user/profile/Yeti) 录制，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。音频链接为 https://tatoeba.org/audio/download/ 加录音编号。
- 德汉词典按需加载。数据提取与授权见 [词典许可](public/wb1/LICENSE.txt)。
