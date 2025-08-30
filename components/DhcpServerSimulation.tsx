import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, DhcpServerConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface DhcpServerSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const DhcpServerSimulation: React.FC<DhcpServerSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<DhcpServerConfig>({
        dhcpInterface: 'ether2-lan',
        addressSpace: '192.168.20.0/24',
        gateway: '192.168.20.1',
        addressPool: '192.168.20.10-192.168.20.254',
        dnsServers: '8.8.8.8',
        leaseTime: '10m'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setConfig(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await evaluateSimulationConfig(selectedMenu.name, config);
            setResult(response);
        } catch (err) {
            setError('Gagal mendapatkan evaluasi dari AI. Silakan coba lagi.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-extrabold text-gray-900 border-b pb-4 mb-6 flex items-center shrink-0">
                <selectedMenu.icon className="w-8 h-8 mr-4 text-indigo-600" />
                {selectedMenu.name}
            </h2>

            <div className="flex-1 overflow-y-auto pr-2">
                <p className="mb-6 text-gray-600">
                    Lengkapi form berikut untuk mensimulasikan proses "DHCP Setup" di MikroTik. AI akan mengevaluasi dan menjelaskan hasil dari konfigurasi Anda.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="dhcpInterface" className="block text-sm font-medium text-gray-700 mb-1">DHCP Server Interface</label>
                            <input
                                type="text"
                                id="dhcpInterface"
                                name="dhcpInterface"
                                value={config.dhcpInterface}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: ether2, bridge-lan"
                            />
                        </div>
                         <div>
                            <label htmlFor="addressSpace" className="block text-sm font-medium text-gray-700 mb-1">DHCP Address Space</label>
                            <input
                                type="text"
                                id="addressSpace"
                                name="addressSpace"
                                value={config.addressSpace}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.20.0/24"
                            />
                        </div>
                        <div>
                            <label htmlFor="gateway" className="block text-sm font-medium text-gray-700 mb-1">Gateway for DHCP Network</label>
                            <input
                                type="text"
                                id="gateway"
                                name="gateway"
                                value={config.gateway}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.20.1"
                            />
                        </div>
                         <div>
                            <label htmlFor="addressPool" className="block text-sm font-medium text-gray-700 mb-1">Addresses to Give Out</label>
                            <input
                                type="text"
                                id="addressPool"
                                name="addressPool"
                                value={config.addressPool}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.20.10-192.168.20.200"
                            />
                        </div>
                        <div>
                            <label htmlFor="dnsServers" className="block text-sm font-medium text-gray-700 mb-1">DNS Servers</label>
                            <input
                                type="text"
                                id="dnsServers"
                                name="dnsServers"
                                value={config.dnsServers}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 8.8.8.8, 1.1.1.1"
                            />
                        </div>
                        <div>
                            <label htmlFor="leaseTime" className="block text-sm font-medium text-gray-700 mb-1">Lease Time</label>
                            <input
                                type="text"
                                id="leaseTime"
                                name="leaseTime"
                                value={config.leaseTime}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 10m, 1h, 1d"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
                        >
                            {isLoading ? 'Memproses...' : 'Simulasikan Konfigurasi'}
                        </button>
                    </div>
                </form>

                <div className="mt-8">
                    {isLoading && <LoadingSpinner />}
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-400 p-4">
                            <p className="font-bold text-red-800">Terjadi Kesalahan</p>
                            <p className="text-red-700">{error}</p>
                        </div>
                    )}
                    {result && (
                        <div className="bg-gray-50 p-6 rounded-lg border prose prose-lg max-w-none">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};