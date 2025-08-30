import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, FirewallFilterConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface FirewallFilterSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const FirewallFilterSimulation: React.FC<FirewallFilterSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<FirewallFilterConfig>({
        chain: 'forward',
        action: 'drop',
        srcAddress: '192.168.88.0/24',
        dstAddress: '',
        protocol: 'any',
        dstPort: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
                    Buat aturan <span className="font-semibold">Firewall Filter</span> dengan mengisi form di bawah ini. AI akan menganalisis dan menjelaskan dampak dari aturan yang Anda buat pada jaringan.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <label htmlFor="chain" className="block text-sm font-medium text-gray-700 mb-1">Chain</label>
                            <select
                                id="chain"
                                name="chain"
                                value={config.chain}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="input">input</option>
                                <option value="forward">forward</option>
                                <option value="output">output</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="action" className="block text-sm font-medium text-gray-700 mb-1">Action</label>
                            <select
                                id="action"
                                name="action"
                                value={config.action}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="accept">accept</option>
                                <option value="drop">drop</option>
                                <option value="reject">reject</option>
                                <option value="log">log</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="protocol" className="block text-sm font-medium text-gray-700 mb-1">Protocol</label>
                            <select
                                id="protocol"
                                name="protocol"
                                value={config.protocol}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="any">any</option>
                                <option value="tcp">tcp</option>
                                <option value="udp">udp</option>
                                <option value="icmp">icmp</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="srcAddress" className="block text-sm font-medium text-gray-700 mb-1">Src. Address</label>
                            <input
                                type="text"
                                id="srcAddress"
                                name="srcAddress"
                                value={config.srcAddress}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 192.168.1.0/24 (opsional)"
                            />
                        </div>
                        <div>
                            <label htmlFor="dstAddress" className="block text-sm font-medium text-gray-700 mb-1">Dst. Address</label>
                            <input
                                type="text"
                                id="dstAddress"
                                name="dstAddress"
                                value={config.dstAddress}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 8.8.8.8 (opsional)"
                            />
                        </div>
                        <div>
                            <label htmlFor="dstPort" className="block text-sm font-medium text-gray-700 mb-1">Dst. Port</label>
                            <input
                                type="text"
                                id="dstPort"
                                name="dstPort"
                                value={config.dstPort}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Contoh: 80, 443 (opsional)"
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