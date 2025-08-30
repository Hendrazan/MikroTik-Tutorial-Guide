import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, SimpleQueueConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface SimpleQueueSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const SimpleQueueSimulation: React.FC<SimpleQueueSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<SimpleQueueConfig>({
        name: 'limit-user-01',
        target: '192.168.88.10',
        maxLimitUpload: '512k',
        maxLimitDownload: '2M'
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
                    Isi formulir di bawah ini untuk mensimulasikan pembuatan aturan <span className="font-semibold">Simple Queue</span> di MikroTik. Setelah Anda mengirimkan konfigurasi, AI akan mengevaluasinya.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={config.name}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: limit-pc-budi"
                            />
                        </div>
                        <div>
                            <label htmlFor="target" className="block text-sm font-medium text-gray-700 mb-1">Target</label>
                            <input
                                type="text"
                                id="target"
                                name="target"
                                value={config.target}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.88.0/24"
                            />
                        </div>
                        <div>
                            <label htmlFor="maxLimitUpload" className="block text-sm font-medium text-gray-700 mb-1">Max Limit (Upload)</label>
                            <input
                                type="text"
                                id="maxLimitUpload"
                                name="maxLimitUpload"
                                value={config.maxLimitUpload}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 512k, 1M"
                            />
                        </div>
                        <div>
                            <label htmlFor="maxLimitDownload" className="block text-sm font-medium text-gray-700 mb-1">Max Limit (Download)</label>
                            <input
                                type="text"
                                id="maxLimitDownload"
                                name="maxLimitDownload"
                                value={config.maxLimitDownload}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 2M, 10M"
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
