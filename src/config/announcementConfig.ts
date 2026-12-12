import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content: "深空玻璃、流萤和轻量桌宠已上线；右上角可以在深空与奶油之间切换。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "看看现在在做什么",
		// 链接 URL
		url: "/dynamic/",
		// 内部链接
		external: false,
	},
};
