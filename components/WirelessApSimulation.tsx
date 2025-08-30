import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, WirelessApConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface WirelessApSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const WirelessApSimulation: React.FC<WirelessApSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState({
        interface: 'wlan1',
        ssid: 'MyMikroTikAP',
        band: '2ghz-b/g/n',
        wpa2Password: 'secretpassword'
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

        const fullConfig: WirelessApConfig = {
            ...config,
            mode: 'ap-bridge',
            securityProfile: 'profile-wpa2', // A sensible default name for the security profile
        };

        try {
            const response = await evaluateSimulationConfig(selectedMenu.name, fullConfig);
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
                    Ini adalah salah satu konfigurasi paling umum di MikroTik: menjadikannya sebagai <span className="font-semibold">Access Point (AP)</span> Wi-Fi. Isi formulir di bawah untuk membuat jaringan wireless sederhana dengan keamanan WPA2.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="interface" className="block text-sm font-medium text-gray-700 mb-1">Interface</label>
                            <input
                                type="text"
                                id="interface"
                                name="interface"
                                value={config.interface}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: wlan1"
                            />
                        </div>
                        <div>
                            <label htmlFor="ssid" className="block text-sm font-medium text-gray-700 mb-1">SSID (Nama Wi-Fi)</label>
                            <input
                                type="text"
                                id="ssid"
                                name="ssid"
                                value={config.ssid}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Nama jaringan Wi-Fi Anda"
                            />
                        </div>
                        <div>
                            <label htmlFor="band" className="block text-sm font-medium text-gray-700 mb-1">Band</label>
                            <input
                                type="text"
                                id="band"
                                name="band"
                                value={config.band}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Cth: 2ghz-b/g/n atau 5ghz-a/n/ac"
                            />
                        </div>
                        <div>
                            <label htmlFor="wpa2Password" className="block text-sm font-medium text-gray-700 mb-1">Password WPA2</label>
                            <input
                                type="password"
                                id="wpa2Password"
                                name="wpa2Password"
                                value={config.wpa2Password}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Minimal 8 karakter"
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