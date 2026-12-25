import type { ProfileConfig } from "../types/config";

// 个人资料配置
export const profileConfig: ProfileConfig = {
	avatar: "/xu-preview.svg", // 相对于 /src 目录。如果以 '/' 开头，则相对于 /public 目录
	name: "XUCHENXU2004",
	bio: "生活记录、技术实践、阅读与思考。",
	typewriter: {
		enable: false, // 启用个人简介打字机效果
		speed: 80, // 打字速度（毫秒）
	},
	links: [{ name: "GitHub", icon: "fa7-brands:github", url: "https://github.com/xuchenxu2004" }],
};
