import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, IpsecVpnConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface IpsecVpnSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const IpsecVpnSimulation: React.FC<IpsecVpnSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<IpsecVpnConfig>({
        peerAddress: '203.0.113.2',
        secret: 'mySuperSecretKey',
        localNetwork: '192.168.88.0/24',
        remoteNetwork: '192.168.1.0/24'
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
                    Konfigurasi terowongan (tunnel) <span className="font-semibold">IPsec VPN site-to-site</span> untuk menghubungkan dua jaringan berbeda secara aman melalui internet. Ini adalah konfigurasi dasar menggunakan pre-shared key.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="peerAddress" className="block text-sm font-medium text-gray-700 mb-1">Alamat Peer (Router Lawan)</label>
                            <input
                                type="text"
                                id="peerAddress"
                                name="peerAddress"
                                value={config.peerAddress}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Alamat IP Publik router tujuan"
                            />
                        </div>
                        <div>
                            <label htmlFor="secret" className="block text-sm font-medium text-gray-700 mb-1">IPsec Secret (Pre-Shared Key)</label>
                            <input
                                type="password"
                                id="secret"
                                name="secret"
                                value={config.secret}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Kunci rahasia yang sama di kedua sisi"
                            />
                        </div>
                        <div>
                            <label htmlFor="localNetwork" className="block text-sm font-medium text-gray-700 mb-1">Jaringan Lokal Anda (Src. Address)</label>
                            <input
                                type="text"
                                id="localNetwork"
                                name="localNetwork"
                                value={config.localNetwork}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.88.0/24"
                            />
                        </div>
                        <div>
                            <label htmlFor="remoteNetwork" className="block text-sm font-medium text-gray-700 mb-1">Jaringan Remote (Dst. Address)</label>
                            <input
                                type="text"
                                id="remoteNetwork"
                                name="remoteNetwork"
                                value={config.remoteNetwork}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.1.0/24"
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