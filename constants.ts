import type { MenuItem } from './types';
// FIX: Removed imports for Dot1xIcon, PartitionIcon, NewWinboxIcon, ExitIcon, and WindowsIcon as they are not exported from './components/Icons'.
import {
  QuickSetIcon, CapsmanIcon, InterfacesIcon, WirelessIcon, BridgeIcon, PppIcon,
  SwitchIcon, MeshIcon, IpIcon, MplsIcon, RoutingIcon, SystemIcon, QueuesIcon,
  FilesIcon, LogIcon, RadiusIcon, ToolsIcon, NewTerminalIcon,
  MakeSupoutIcon,
  GenericSubMenuIcon, Ipv6Icon, HotspotIcon, UserManagerIcon, LabIcon, FirewallIcon, WebProxyIcon
} from './components/Icons';

export const MENU_ITEMS: MenuItem[] = [
  {
    name: 'Lab Praktik',
    icon: LabIcon,
    isPractice: true,
    children: [
      { name: 'Limit Bandwidth (Simple Queue)', icon: QueuesIcon, isPractice: true },
      { name: 'Konfigurasi Bridge LAN', icon: BridgeIcon, isPractice: true },
      { name: 'Konfigurasi Wireless AP', icon: WirelessIcon, isPractice: true },
      { name: 'Konfigurasi Hotspot', icon: HotspotIcon, isPractice: true },
      { name: 'Konfigurasi DHCP Server', icon: IpIcon, isPractice: true },
      { name: 'Konfigurasi Firewall Filter', icon: FirewallIcon, isPractice: true },
      { name: 'Konfigurasi Firewall NAT', icon: FirewallIcon, isPractice: true },
      { name: 'Konfigurasi Web Proxy', icon: WebProxyIcon, isPractice: true },
      { name: 'Konfigurasi PPPoE Server', icon: PppIcon, isPractice: true },
      { name: 'Konfigurasi VLAN', icon: InterfacesIcon, isPractice: true },
      { name: 'Konfigurasi IPsec VPN', icon: FirewallIcon, isPractice: true },
    ]
  },
  { name: 'Quick Set', icon: QuickSetIcon },
  { name: 'CAPsMAN', icon: CapsmanIcon },
  { 
    name: 'Interfaces', 
    icon: InterfacesIcon,
    children: [
      { name: 'Interface List', icon: GenericSubMenuIcon },
      { name: 'Ethernet', icon: GenericSubMenuIcon },
      { name: 'VLAN', icon: GenericSubMenuIcon },
      { name: 'Bonding', icon: GenericSubMenuIcon },
      { name: 'Bridge', icon: GenericSubMenuIcon },
      { name: 'GRE Tunnel', icon: GenericSubMenuIcon },
    ]
  },
  { 
    name: 'Wireless', 
    icon: WirelessIcon,
    children: [
      { name: 'WiFi Interfaces', icon: GenericSubMenuIcon },
      { name: 'Security Profiles', icon: GenericSubMenuIcon },
      { name: 'Access List', icon: GenericSubMenuIcon },
      { name: 'Connect List', icon: GenericSubMenuIcon },
      { name: 'CAP', icon: GenericSubMenuIcon },
    ]
  },
  { 
    name: 'Bridge', 
    icon: BridgeIcon,
    children: [
      { name: 'Bridge', icon: GenericSubMenuIcon },
      { name: 'Ports', icon: GenericSubMenuIcon },
      { name: 'Hosts', icon: GenericSubMenuIcon },
      { name: 'Filters', icon: GenericSubMenuIcon },
      { name: 'NAT', icon: GenericSubMenuIcon },
    ]
  },
  { 
    name: 'PPP', 
    icon: PppIcon,
    children: [
        { name: 'Interface', icon: GenericSubMenuIcon },
        { name: 'Profiles', icon: GenericSubMenuIcon },
        { name: 'Secrets', icon: GenericSubMenuIcon },
        { name: 'Active Connections', icon: GenericSubMenuIcon },
    ]
  },
  { name: 'Switch', icon: SwitchIcon },
  { name: 'Mesh', icon: MeshIcon },
  { 
    name: 'IP', 
    icon: IpIcon, 
    children: [
      { name: 'ARP', icon: GenericSubMenuIcon },
      { name: 'Addresses', icon: GenericSubMenuIcon },
      { name: 'Pool', icon: GenericSubMenuIcon },
      { name: 'DHCP Client', icon: GenericSubMenuIcon },
      { 
        name: 'DHCP Server', 
        icon: GenericSubMenuIcon,
        children: [
            { name: 'Servers', icon: GenericSubMenuIcon },
            { name: 'Networks', icon: GenericSubMenuIcon },
            { name: 'Leases', icon: GenericSubMenuIcon },
        ]
      },
      { name: 'DHCP Relay', icon: GenericSubMenuIcon },
      { name: 'DNS', icon: GenericSubMenuIcon },
      { 
        name: 'Firewall', 
        icon: FirewallIcon,
        children: [
          { name: 'Filter Rules', icon: GenericSubMenuIcon },
          { name: 'NAT', icon: GenericSubMenuIcon },
          { name: 'Mangle', icon: GenericSubMenuIcon },
          { name: 'Service Ports', icon: GenericSubMenuIcon },
          { name: 'Connections', icon: GenericSubMenuIcon },
          { name: 'Address Lists', icon: GenericSubMenuIcon },
          { name: 'Layer7 Protocols', icon: GenericSubMenuIcon },
        ]
      },
      { name: 'Hotspot', icon: HotspotIcon },
      { name: 'IPsec', icon: GenericSubMenuIcon },
      { name: 'Neighbors', icon: GenericSubMenuIcon },
      { name: 'Routes', icon: GenericSubMenuIcon },
      { name: 'Services', icon: GenericSubMenuIcon },
      { name: 'Web Proxy', icon: GenericSubMenuIcon },
    ]
  },
  {
    name: 'IPv6',
    icon: Ipv6Icon,
    children: [
      { name: 'Addresses', icon: GenericSubMenuIcon },
      { name: 'Neighbors', icon: GenericSubMenuIcon },
      { name: 'Routes', icon: GenericSubMenuIcon },
      { name: 'DHCP Client', icon: GenericSubMenuIcon },
      { name: 'DHCP Server', icon: GenericSubMenuIcon },
      { name: 'Firewall', icon: FirewallIcon },
    ]
  },
  { name: 'MPLS', icon: MplsIcon },
  { 
    name: 'Routing', 
    icon: RoutingIcon,
    children: [
      { name: 'BGP', icon: GenericSubMenuIcon },
      { name: 'OSPF', icon: GenericSubMenuIcon },
      { name: 'RIP', icon: GenericSubMenuIcon },
    ]
  },
  { 
    name: 'System', 
    icon: SystemIcon,
    children: [
      { name: 'Auto Upgrade', icon: GenericSubMenuIcon },
      { name: 'Certificates', icon: GenericSubMenuIcon },
      { name: 'Clock', icon: GenericSubMenuIcon },
      { name: 'Health', icon: GenericSubMenuIcon },
      { name: 'Identity', icon: GenericSubMenuIcon },
      { name: 'License', icon: GenericSubMenuIcon },
      { name: 'Logging', icon: GenericSubMenuIcon },
      { name: 'NTP Client', icon: GenericSubMenuIcon },
      { name: 'Packages', icon: GenericSubMenuIcon },
      { name: 'Password', icon: GenericSubMenuIcon },
      { name: 'Ports', icon: GenericSubMenuIcon },
      { name: 'Reboot', icon: GenericSubMenuIcon },
      { name: 'Reset Configuration', icon: GenericSubMenuIcon },
      { name: 'Resources', icon: GenericSubMenuIcon },
      { name: 'RouterBOARD', icon: GenericSubMenuIcon },
      { name: 'Scheduler', icon: GenericSubMenuIcon },
      { name: 'Scripts', icon: GenericSubMenuIcon },
      { name: 'Shutdown', icon: GenericSubMenuIcon },
      { 
        name: 'Users', 
        icon: GenericSubMenuIcon,
        children: [
            { name: 'Users', icon: GenericSubMenuIcon },
            { name: 'Groups', icon: GenericSubMenuIcon },
            { name: 'Active Users', icon: GenericSubMenuIcon },
        ]
      },
    ]
  },
  { 
    name: 'Queues', 
    icon: QueuesIcon,
    children: [
      { name: 'Simple Queues', icon: GenericSubMenuIcon },
      { name: 'Queue Tree', icon: GenericSubMenuIcon },
      { name: 'Queue Types', icon: GenericSubMenuIcon },
    ]
  },
  { name: 'Files', icon: FilesIcon },
  { name: 'Log', icon: LogIcon },
  { 
    name: 'RADIUS', 
    icon: RadiusIcon,
    children: [
      { name: 'RADIUS', icon: GenericSubMenuIcon },
      { name: 'Incoming', icon: GenericSubMenuIcon },
    ]
  },
  { 
    name: 'Tools', 
    icon: ToolsIcon,
    children: [
      { name: 'Bandwidth Test', icon: GenericSubMenuIcon },
      { name: 'Email', icon: GenericSubMenuIcon },
      { name: 'Netwatch', icon: GenericSubMenuIcon },
      { name: 'Packet Sniffer', icon: GenericSubMenuIcon },
      { name: 'Ping', icon: GenericSubMenuIcon },
      { name: 'Torch', icon: GenericSubMenuIcon },
      { name: 'Traceroute', icon: GenericSubMenuIcon },
    ]
  },
  { name: 'New Terminal', icon: NewTerminalIcon },
  { name: 'Hotspot', icon: HotspotIcon },
  { name: 'User Manager', icon: UserManagerIcon },
  { name: 'Make Supout.rif', icon: MakeSupoutIcon },
];