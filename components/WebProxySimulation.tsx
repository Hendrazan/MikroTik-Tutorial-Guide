import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, WebProxyConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface WebProxySimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const WebProxySimulation: React.FC<WebProxySimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<WebProxyConfig>({
        enabled: true,
        port: '8080',
        cacheAdministrator: 'admin@example.com',
        cacheOnDisk: true,
        blockSite: 'example-blocked-site.com'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setConfig(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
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
                    Simulasikan konfigurasi <span className="font-semibold">Web Proxy</span> untuk memfilter konten web. Isi form di bawah, dan AI akan menganalisis serta memberikan skrip yang sesuai.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <div className="md:col-span-2">
                            <h3 className="text-lg font-medium text-gray-800 mb-2">Pengaturan Umum</h3>
                        </div>
                        <div>
                            <label htmlFor="port" className="block text-sm font-medium text-gray-700 mb-1">Port</label>
                            <input
                                type="text"
                                id="port"
                                name="port"
                                value={config.port}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 8080"
                            />
                        </div>
                         <div>
                            <label htmlFor="cacheAdministrator" className="block text-sm font-medium text-gray-700 mb-1">Cache Administrator</label>
                            <input
                                type="email"
                                id="cacheAdministrator"
                                name="cacheAdministrator"
                                value={config.cacheAdministrator}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: webmaster@sekolah.net"
                            />
                        </div>
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input id="enabled" name="enabled" type="checkbox" checked={config.enabled} onChange={handleInputChange} className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="enabled" className="font-medium text-gray-700">Enabled</label>
                            </div>
                        </div>
                        <div className="flex items-start">
                             <div className="flex items-center h-5">
                                <input id="cacheOnDisk" name="cacheOnDisk" type="checkbox" checked={config.cacheOnDisk} onChange={handleInputChange} className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="cacheOnDisk" className="font-medium text-gray-700">Cache on Disk</label>
                            </div>
                        </div>

                         <div className="md:col-span-2 pt-4">
                            <h3 className="text-lg font-medium text-gray-800 mb-2">Aturan Pemblokiran Sederhana</h3>
                        </div>
                         <div className="md:col-span-2">
                            <label htmlFor="blockSite" className="block text-sm font-medium text-gray-700 mb-1">Blokir Situs (Dst. Host)</label>
                            <input
                                type="text"
                                id="blockSite"
                                name="blockSite"
                                value={config.blockSite}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: tiktok.com"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end pt-4">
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
