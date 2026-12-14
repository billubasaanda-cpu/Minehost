export type DifficultyMode = 'peaceful' | 'easy' | 'normal' | 'hard';
export type GameModeType = 'survival' | 'creative' | 'adventure' | 'spectator';
export type NetworkingMode = 'none' | 'pinggy' | 'playit' | 'tailscale' | 'custom_tunnel';
export type NavSection = 'dashboard' | 'friends' | 'config' | 'plugins' | 'logs' | 'setup';

export interface CuratedPlugin {
  id: string;
  name: string;
  category: 'Crossplay' | 'Protocol' | 'Cracked' | 'Essentials' | 'Performance' | 'Permissions';
  description: string;
  requiredForCrossplay?: boolean;
  sourceLabel: string;
  fileName: string;
  defaultEnabled: boolean;
}

export interface MineHostServerConfig {
  serverName: string;
  mcVersion: string;
  ramMb: number;
  maxPlayers: number;
  onlineMode: boolean;
  difficulty: DifficultyMode;
  gamemode: GameModeType;
  pvp: boolean;
  allowNether: boolean;
  allowFlight: boolean;
  enableCommandBlock: boolean;
  hardcore: boolean;
  whiteList: boolean;
  spawnMonsters: boolean;
  spawnAnimals: boolean;
  spawnNpcs: boolean;
  levelSeed: string;
  spawnProtection: number;
  viewDistance: number;
  simulationDistance: number;
  motd: string;
  javaPort: number;
  bedrockPort: number;
  geyserEnabled: boolean;
  floodgateEnabled: boolean;
  networkingMode: NetworkingMode;
  verifiedJavaAddress: string;
  verifiedBedrockAddress: string;
  maxSessionMinutes: number;
  autoSaveWorldBackup: boolean;
  enabledPlugins: string[];
  customPluginUrls: string[];
}

export interface GeneratedRepoFile {
  path: string;
  content: string;
  description: string;
}

export interface GitHubUserProfile {
  id: number;
  login: string;
  name: string | null;
  avatarUrl: string;
  htmlUrl: string;
}

export interface AuthStatusResponse {
  connected: boolean;
  oauthConfigured: boolean;
  callbackUrl: string;
  user: GitHubUserProfile | null;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  fullName: string;
  owner: string;
  private: boolean;
  defaultBranch: string;
  htmlUrl: string;
  updatedAt: string;
  description: string | null;
}

export interface GitHubWorkflowRunSummary {
  id: number;
  runNumber: number;
  name: string;
  status: string;
  conclusion: string | null;
  htmlUrl: string;
  createdAt: string;
  runStartedAt: string | null;
  updatedAt: string;
  event: string;
}

export interface GitHubJobStep {
  name: string;
  status: string;
  conclusion: string | null;
  number: number;
}

export interface GitHubJobSummary {
  id: number;
  name: string;
  status: string;
  conclusion: string | null;
  startedAt: string | null;
  completedAt: string | null;
  htmlUrl: string;
  steps: GitHubJobStep[];
}

export interface SessionTiming {
  elapsedSeconds: number;
  remainingSeconds: number;
  hardLimitRemainingSeconds: number;
  percentUsed: number;
  isNearLimit: boolean;
}

export interface LiveConnectionInfo {
  runId: number;
  provider: string;
  javaAddress: string;
  bedrockHost: string;
  bedrockPort: number;
  bedrockAddress: string;
  updatedAt: string;
  listeningPorts?: string;
  consoleTail?: string[];
}

export interface ServerStatusResponse {
  serverStatus: 'offline' | 'starting' | 'online';
  latestRun: GitHubWorkflowRunSummary | null;
  jobs: GitHubJobSummary[];
  runs: GitHubWorkflowRunSummary[];
  timing: SessionTiming | null;
  liveConnection?: LiveConnectionInfo | null;
}
