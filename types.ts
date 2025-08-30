import type React from 'react';

export interface MenuItem {
  name: string;
  icon: React.FC<{ className?: string }>;
  children?: MenuItem[];
  isPractice?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface SimpleQueueConfig {
  name: string;
  target: string;
  maxLimitUpload: string;
  maxLimitDownload: string;
}

export interface HotspotConfig {
  hotspotInterface: string;
  localAddress: string;
  addressPool: string;
  dnsServers: string;
  dnsName: string;
  adminUser: string;
  adminPassword: string;
}

export interface DhcpServerConfig {
  dhcpInterface: string;
  addressSpace: string;
  gateway: string;
  addressPool: string;
  dnsServers: string;
  leaseTime: string;
}

export interface FirewallFilterConfig {
  chain: 'input' | 'forward' | 'output';
  action: 'accept' | 'drop' | 'reject' | 'log';
  srcAddress: string;
  dstAddress: string;
  protocol: 'tcp' | 'udp' | 'icmp' | 'any';
  dstPort: string;
}

export interface FirewallNatConfig {
  chain: 'srcnat' | 'dstnat';
  action: 'masquerade' | 'accept' | 'dst-nat' | 'netmap' | 'redirect';
  srcAddress: string;
  outInterface: string;
}

export interface WebProxyConfig {
  enabled: boolean;
  port: string;
  cacheAdministrator: string;
  cacheOnDisk: boolean;
  blockSite: string;
}

export interface PppoeServerConfig {
  serviceName: string;
  interface: string;
  oneSessionPerHost: boolean;
  defaultProfile: string;
}

export interface VlanConfig {
  name: string;
  vlanId: string;
  interface: string;
  address: string;
}

export interface IpsecVpnConfig {
    peerAddress: string;
    secret: string;
    localNetwork: string;
    remoteNetwork: string;
}

export interface BridgeConfig {
  name: string;
  ports: string;
}

export interface WirelessApConfig {
  interface: string;
  mode: 'ap-bridge';
  ssid: string;
  band: string;
  securityProfile: string;
  wpa2Password: string;
}