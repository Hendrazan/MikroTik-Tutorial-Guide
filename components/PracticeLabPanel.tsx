import React from 'react';
import type { MenuItem } from '../types';
import { SimpleQueueSimulation } from './SimpleQueueSimulation';
import { HotspotSimulation } from './HotspotSimulation';
import { DhcpServerSimulation } from './DhcpServerSimulation';
import { FirewallFilterSimulation } from './FirewallFilterSimulation';
import { FirewallNatSimulation } from './FirewallNatSimulation';
import { WebProxySimulation } from './WebProxySimulation';
import { PppoeServerSimulation } from './PppoeServerSimulation';
import { VlanSimulation } from './VlanSimulation';
import { IpsecVpnSimulation } from './IpsecVpnSimulation';
import { BridgeSimulation } from './BridgeSimulation';
import { WirelessApSimulation } from './WirelessApSimulation';

interface PracticeLabPanelProps {
  selectedMenu: MenuItem | null;
}

const WelcomeScreen: React.FC = () => (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Selamat Datang di Lab Praktik</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Di sini Anda dapat mempraktikkan konfigurasi MikroTik secara interaktif.
        Pilih salah satu skenario latihan dari menu "Lab Praktik" di sidebar untuk memulai.
      </p>
    </div>
);

const PracticeLabContent: React.FC<PracticeLabPanelProps> = ({ selectedMenu }) => {
    if (!selectedMenu || selectedMenu.name === 'Lab Praktik') {
        return <WelcomeScreen />;
    }

    switch (selectedMenu.name) {
        case 'Limit Bandwidth (Simple Queue)':
            return <SimpleQueueSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Bridge LAN':
            return <BridgeSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Wireless AP':
            return <WirelessApSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Hotspot':
            return <HotspotSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi DHCP Server':
            return <DhcpServerSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Firewall Filter':
            return <FirewallFilterSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Firewall NAT':
            return <FirewallNatSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi Web Proxy':
            return <WebProxySimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi PPPoE Server':
            return <PppoeServerSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi VLAN':
            return <VlanSimulation selectedMenu={selectedMenu} />;
        case 'Konfigurasi IPsec VPN':
            return <IpsecVpnSimulation selectedMenu={selectedMenu} />;
        default:
            return <p className="text-center text-gray-600">Simulasi untuk menu ini belum tersedia.</p>;
    }
};

export const PracticeLabPanel: React.FC<PracticeLabPanelProps> = ({ selectedMenu }) => {
    return (
        <div className="bg-white h-full rounded-lg shadow-md p-6 md:p-10 flex flex-col overflow-y-auto">
            <PracticeLabContent selectedMenu={selectedMenu} />
        </div>
    );
};