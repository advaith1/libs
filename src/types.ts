type version = 6 | 7 | 8 | 9 | 10 | string
type voiceVersion = '-' | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 'E2EE' | string
export type LinkableString = string | { text: string; url?: string; urls?: string[]; details?: string }

export interface Lib {
	name: string
	fork?: boolean
	deprecated?: boolean
	url: string
	language: string
	apiVer: version
	gwVer: version
	voiceVer: voiceVersion
	slashCommands: LinkableString
	messageComponents: LinkableString
	modals: LinkableString
	threads: LinkableString
	guildStickers: LinkableString
	contextMenus: LinkableString
	scheduledEvents: LinkableString
	timeouts: LinkableString
	automod: LinkableString
	forums: LinkableString
	monetization: LinkableString
	userApps: LinkableString
	polls: LinkableString
	forwarding: LinkableString
	appEmoji: LinkableString
	search: LinkableString
}
