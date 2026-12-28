import type { Lib } from './src/types'

// the data powering the chart
// please keep in the same order as Discord's docs (https://discord.dev/topics/community-resources#libraries-discord-libraries):
// sort language alphabetically and then name alphabetically

export const libs: Lib[] = [
	{
		name: 'Concord',
		url: 'https://github.com/Cogmasters/concord',
		language: 'C',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: channel_types and default_values on select menus, collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Partial',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Orca',
		url: 'https://github.com/cee-studio/orca',
		language: 'C',
		apiVer: 9,
		gwVer: 9,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: autocomplete, perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'No',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'DisCatSharp',
		url: 'https://github.com/Aiko-IT-Systems/DisCatSharp',
		language: 'C#',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Partial',
			details: 'Missing: mentions_role_id, replied_to_user_id'
		}
	},
	{
		name: 'Discord.Net',
		url: 'https://github.com/discord-net/Discord.Net',
		language: 'C#',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Partial',
			details: 'Missing: has, embed, link and attachment filters'
		}
	},
	{
		name: 'DSharpPlus',
		url: 'https://github.com/DSharpPlus/DSharpPlus',
		language: 'C#',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE (Dev Version)',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/DSharpPlus/DSharpPlus/pull/2490',
				'https://github.com/DSharpPlus/DSharpPlus/pull/2492',
				'https://github.com/DSharpPlus/DSharpPlus/pull/2494'
			],
			details: 'Missing: Components V2 (in dev version), collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PR',
			url: 'https://github.com/DSharpPlus/DSharpPlus/pull/2493',
			details: 'Missing: select menus and file uploads (in dev version), color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Dev Version',
		forums: 'Yes',
		monetization: 'Dev Version',
		userApps: 'Dev Version',
		polls: 'Dev Version',
		forwarding: 'Dev Version',
		appEmoji: 'Dev Version',
		search: {
			text: 'Has a PR',
			url: 'https://github.com/DSharpPlus/DSharpPlus/pull/2487'
		}
	},
	{
		name: 'NetCord',
		url: 'https://github.com/NetCordDev/NetCord',
		language: 'C#',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Partial',
			details: 'Missing: mentions_role_id, replied_to_user_id, replied_to_message_id'
		}
	},
	{
		name: 'Remora.Discord',
		url: 'https://github.com/Remora/Remora.Discord',
		language: 'C#',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'D++',
		url: 'https://github.com/brainboxdotcc/DPP',
		language: 'C++',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Discord++',
		url: 'https://github.com/DiscordPP/discordpp',
		language: 'C++',
		apiVer: 9,
		gwVer: 9,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: autocomplete, perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'DiscordCoreAPI',
		url: 'https://github.com/RealTimeChris/DiscordCoreAPI',
		language: 'C++',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '4',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Sleepy Discord',
		url: 'https://github.com/yourWaifu/sleepy-discord',
		language: 'C++',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 3,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'No',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'discljord',
		url: 'https://github.com/discljord/discljord',
		language: 'Clojure',
		apiVer: 9,
		gwVer: 9,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'discordcr',
		url: 'https://github.com/shardlab/discordcr',
		language: 'Crystal',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 4,
		slashCommands: 'No',
		messageComponents: 'No',
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'No',
		contextMenus: {
			text: 'Has a PR',
			url: 'https://github.com/shardlab/discordcr/pull/31'
		},
		scheduledEvents: {
			text: 'Has a PR',
			url: 'https://github.com/shardlab/discordcr/pull/37'
		},
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Mineral',
		url: 'https://github.com/mineral-dart',
		language: 'Dart',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: perms v2'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'nyxx',
		url: 'https://github.com/nyxx-discord/nyxx',
		language: 'Dart',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'coxir',
		url: 'https://github.com/satom99/coxir',
		language: 'Elixir',
		apiVer: 9,
		gwVer: 8,
		voiceVer: 4,
		slashCommands: 'No',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: select menus, Components V2'
		},
		modals: 'No',
		threads: 'No',
		guildStickers: 'No',
		contextMenus: 'No',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Nostrum',
		url: 'https://github.com/Kraigie/nostrum',
		language: 'Elixir',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE (Dev Version)',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'No',
		userApps: 'No',
		polls: 'Yes',
		forwarding: 'No',
		appEmoji: 'Dev Version',
		search: 'No'
	},
	{
		name: 'arikawa',
		url: 'https://github.com/diamondburned/arikawa',
		language: 'Go',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2 (in dev version), collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus and file uploads (in dev version), file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Partial',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Partial',
		forums: 'Yes',
		monetization: 'No',
		userApps: 'No',
		polls: 'Dev Version',
		forwarding: 'Yes',
		appEmoji: 'No',
		search: {
			text: 'Partial',
			details: 'Missing: limit, slop, multiple values per filter, author_type, mentions_role_id, mention_everyone, replied_to_user_id, replied_to_message_id, pinned, embed, link and attachment filters'
		}
	},
	{
		name: 'DiscordGo',
		url: 'https://github.com/bwmarrin/discordgo',
		language: 'Go',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 1,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus and file uploads (in dev version), file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Has a PR',
			url: 'https://github.com/bwmarrin/discordgo/pull/1711'
		}
	},
	{
		name: 'disgo',
		url: 'https://github.com/DisgoOrg/disgo',
		language: 'Go',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Postcord',
		url: 'https://github.com/Postcord/rest',
		language: 'Go',
		apiVer: 9,
		gwVer: '-',
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Calamity',
		url: 'https://github.com/simmsb/calamity',
		language: 'Haskell',
		apiVer: 10,
		gwVer: 9,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: registering commands, reading command options, reading autocomplete input, perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'No',
		guildStickers: 'No',
		contextMenus: 'No',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'Partial',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'discord-haskell',
		url: 'https://github.com/discord-haskell/discord-haskell',
		language: 'Haskell',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Dev Version',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'discord.jar',
		url: 'https://github.com/discord-jar/discord.jar',
		language: 'Java',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Discord4J',
		url: 'https://github.com/Discord4J/Discord4J',
		language: 'Java',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'JDA',
		url: 'https://github.com/discord-jda/JDA',
		language: 'Java',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/discord-jda/JDA/pull/3165',
				'https://github.com/discord-jda/JDA/pull/3174',
				'https://github.com/discord-jda/JDA/pull/3181'
			],
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PR',
			url: 'https://github.com/discord-jda/JDA/pull/3183',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Detritus',
		url: 'https://github.com/detritusjs/client',
		language: 'JavaScript',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 5,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: autocomplete and perms v2 (in dev version), localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'No',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: {
			text: 'Partial',
			details: 'Missing: slop, author_type, mentions_role_id, mention_everyone, replied_to_user_id, replied_to_message_id, pinned, embed and link filters, sorting'
		}
	},
	{
		name: 'dfx',
		url: 'https://github.com/tim-smart/dfx',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'discord.js',
		url: 'https://github.com/discordjs/discord.js',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Discordeno',
		url: 'https://github.com/discordeno/discordeno',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Dev Version'
	},
	{
		name: 'Dysnomia',
		fork: true,
		url: 'https://github.com/projectdysnomia/dysnomia',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Dev Version'
	},
	{
		name: 'effecord',
		url: 'https://github.com/Darkiee12/effecord',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'Eris',
		url: 'https://github.com/abalabahaha/eris',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects (in dev version), Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: {
			text: 'Has a PR',
			url: 'https://github.com/abalabahaha/eris/pull/1555'
		},
		userApps: {
			text: 'Has a PR',
			url: 'https://github.com/abalabahaha/eris/pull/1532'
		},
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Dev Version',
		search: 'No'
	},
	{
		name: 'Harmony',
		url: 'https://github.com/harmonyland/harmony',
		language: 'JavaScript',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 1,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: perms v2, localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'Yes',
		automod: 'No',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Oceanic',
		url: 'https://github.com/OceanicJS/Oceanic',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Partial',
			details: 'Missing: limit, slop, author_type, mentions_role_id, mention_everyone, replied_to_user_id, replied_to_message_id, embed, link and attachment filters'
		}
	},
	{
		name: 'Seyfert',
		url: 'https://github.com/tiramisulabs/seyfert',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'SnowTransfer',
		url: 'https://github.com/DasWolke/SnowTransfer',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: '-',
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Tiscord',
		url: 'https://github.com/tiscordlib/tiscord',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: autocomplete, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'No',
		timeouts: 'Yes',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'disgroove',
		url: 'https://github.com/sergiogotuzzo/disgroove',
		language: 'JavaScript',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Kord',
		url: 'https://github.com/kordlib/kord',
		language: 'Kotlin',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Dev Version',
		polls: {
			text: 'Has a PR',
			url: 'https://github.com/kordlib/kord/pull/933'
		},
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'discord.lua',
		url: 'https://github.com/filispeen/discord.lua',
		language: 'Lua',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE (Dev Version)',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: {
			text: 'Partial',
			details: 'Missing: fetching a single entitlement, entitlements on interactions'
		},
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'Discordia',
		url: 'https://github.com/SinisterRectus/Discordia',
		language: 'Lua',
		apiVer: 8,
		gwVer: 8,
		voiceVer: 8,
		slashCommands: 'No',
		messageComponents: 'No',
		modals: 'No',
		threads: {
			text: 'Has a PR',
			url: 'https://github.com/SinisterRectus/Discordia/pull/418'
		},
		guildStickers: 'Yes',
		contextMenus: 'No',
		scheduledEvents: 'No',
		timeouts: 'Yes',
		automod: 'No',
		forums: 'No',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'Dimscord',
		url: 'https://github.com/krisppurg/dimscord',
		language: 'Nim',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Partial',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Partial',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'DiscordPHP',
		url: 'https://github.com/discord-php/DiscordPHP',
		language: 'PHP',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'Fenrir',
		url: 'https://github.com/dc-Ragnarok/Fenrir',
		language: 'PHP',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'No',
		userApps: 'Yes',
		polls: 'Partial',
		forwarding: 'Partial',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'RestCord',
		url: 'https://github.com/restcord/restcord',
		language: 'PHP',
		apiVer: 10,
		gwVer: '-',
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'discord.http',
		url: 'https://github.com/AlexFlipnote/discord.http',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'discord.py',
		url: 'https://github.com/Rapptz/discord.py',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Has PR',
			url: 'https://github.com/Rapptz/discord.py/pull/10494',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/Rapptz/discord.py/pull/10563',
				'https://github.com/Rapptz/discord.py/pull/10574',
				'https://github.com/Rapptz/discord.py/pull/10581'
			],
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/Rapptz/discord.py/pull/10494',
				'https://github.com/Rapptz/discord.py/pull/10582'
			],
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Has a PR',
			url: 'https://github.com/Rapptz/discord.py/pull/10518'
		}
	},
	{
		name: 'disnake',
		fork: true,
		url: 'https://github.com/DisnakeDev/disnake',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/DisnakeDev/disnake/pull/1649',
				'https://github.com/DisnakeDev/disnake/pull/1652',
				'https://github.com/DisnakeDev/disnake/pull/1653'
			],
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PR',
			url: 'https://github.com/DisnakeDev/disnake/pull/1654',
			details: 'Missing: file_types on file uploads (in dev version), color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Has a PR',
			url: 'https://github.com/DisnakeDev/disnake/pull/1522'
		}
	},
	{
		name: 'hata',
		url: 'https://github.com/HuyaneMatsu/hata',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 8,
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Partial',
			details: 'Missing: mentions_role_id, replied_to_user_id, replied_to_message_id'
		}
	},
	{
		name: 'hikari',
		url: 'https://github.com/hikari-py/hikari',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'interactions.py',
		url: 'https://github.com/interactions-py/interactions.py',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'No',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'nextcord',
		fork: true,
		url: 'https://github.com/nextcord/nextcord',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: {
			text: 'Has a PR',
			url: 'https://github.com/nextcord/nextcord/pull/1138'
		},
		userApps: 'Yes',
		polls: 'No',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'pycord',
		fork: true,
		url: 'https://github.com/Pycord-Development/pycord',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/Pycord-Development/pycord/pull/3489',
				'https://github.com/Pycord-Development/pycord/pull/3500'
			],
			details: 'Missing: thumbnail sizes (in dev version), collapsibles, overflow menus'
		},
		modals: {
			text: 'Partial, Has PR',
			url: 'https://github.com/Pycord-Development/pycord/pull/3545',
			details: 'Missing: file_types on file uploads (in dev version), color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: {
			text: 'Has a PR',
			url: 'https://github.com/Pycord-Development/pycord/pull/3160'
		}
	},
	{
		name: 'Shoal',
		url: 'https://github.com/relateful/shoal',
		language: 'Python',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: 'Yes',
		modals: 'Yes',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	},
	{
		name: 'discorb',
		url: 'https://github.com/discorb-lib/discorb',
		language: 'Ruby',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: select menus, file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Dev Version',
		monetization: 'No',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'discordrb',
		url: 'https://github.com/shardlab/discordrb',
		language: 'Ruby',
		apiVer: 9,
		gwVer: 9,
		voiceVer: 4,
		slashCommands: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/shardlab/discordrb/pull/245',
				'https://github.com/shardlab/discordrb/pull/472'
			],
			details: 'Missing: localization, file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PR',
			url: 'https://github.com/shardlab/discordrb/pull/486',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PRs',
			urls: [
				'https://github.com/shardlab/discordrb/pull/472',
				'https://github.com/shardlab/discordrb/pull/486'
			],
			details: 'Missing: file_types on file uploads, color pickers'
		},
		threads: 'Yes',
		guildStickers: 'No',
		contextMenus: 'Yes',
		scheduledEvents: 'Dev Version',
		timeouts: 'Yes',
		automod: {
			text: 'Has a PR',
			url: 'https://github.com/shardlab/discordrb/pull/334'
		},
		forums: 'Dev Version',
		monetization: 'No',
		userApps: 'Dev Version',
		polls: 'Dev Version',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Dev Version'
	},
	{
		name: 'DiscordRuby',
		url: 'https://github.com/Adrian-W-J/DiscordRuby',
		language: 'Ruby',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Partial',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Partial',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'Serenity',
		url: 'https://github.com/serenity-rs/serenity',
		language: 'Rust',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: {
			text: 'Partial, Dev Version',
			details: 'Missing: file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial, Has PR',
			url: 'https://github.com/serenity-rs/serenity/pull/3666',
			details: 'Missing: Components V2 (in dev version), collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Has PR',
			url: 'https://github.com/serenity-rs/serenity/pull/3666',
			details: 'Missing: select menus and file uploads (in dev version), color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Partial',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'No'
	},
	{
		name: 'Twilight',
		url: 'https://github.com/twilight-rs/twilight',
		language: 'Rust',
		apiVer: 10,
		gwVer: 10,
		voiceVer: 'E2EE',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial, Dev Version',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial, Dev Version',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Dev Version'
	},
	{
		name: 'AckCord',
		url: 'https://github.com/Katrix/AckCord',
		language: 'Scala',
		apiVer: 9,
		gwVer: 9,
		voiceVer: '-',
		slashCommands: {
			text: 'Partial',
			details: 'Missing: perms v2 and localization (in dev version), file_types on attachment options'
		},
		messageComponents: {
			text: 'Partial',
			details: 'Missing: user/role/mentionable/channel selects, Components V2'
		},
		modals: 'No',
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Dev Version',
		forums: 'Dev Version',
		monetization: 'Partial',
		userApps: 'No',
		polls: 'No',
		forwarding: 'No',
		appEmoji: 'No',
		search: 'No'
	},
	{
		name: 'DiscordBM',
		url: 'https://github.com/DiscordBM/DiscordBM',
		language: 'Swift',
		apiVer: 10,
		gwVer: 10,
		voiceVer: '-',
		slashCommands: 'Yes',
		messageComponents: {
			text: 'Partial',
			details: 'Missing: collapsibles, overflow menus, thumbnail sizes'
		},
		modals: {
			text: 'Partial',
			details: 'Missing: color pickers'
		},
		threads: 'Yes',
		guildStickers: 'Yes',
		contextMenus: 'Yes',
		scheduledEvents: 'Yes',
		timeouts: 'Yes',
		automod: 'Yes',
		forums: 'Yes',
		monetization: 'Yes',
		userApps: 'Yes',
		polls: 'Yes',
		forwarding: 'Yes',
		appEmoji: 'Yes',
		search: 'Yes'
	}
]
