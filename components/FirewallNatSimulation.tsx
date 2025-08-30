import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, FirewallNatConfig } from '../types';
import { evaluateSimulationConfig } from '../services/geminiService';

interface FirewallNatSimulationProps {
    selectedMenu: MenuItem;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-gray-600">Mengevaluasi konfigurasi...</p>
    </div>
);

export const FirewallNatSimulation: React.FC<FirewallNatSimulationProps> = ({ selectedMenu }) => {
    const [config, setConfig] = useState<FirewallNatConfig>({
        chain: 'srcnat',
        action: 'masquerade',
        srcAddress: '192.168.88.0/24',
        outInterface: 'ether1-gateway'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setConfig(prev => ({ ...prev, [name]: value as any }));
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
                    Aturan <span className="font-semibold">Firewall NAT</span> digunakan untuk mengubah alamat IP sumber atau tujuan dari paket data. Skenario paling umum adalah <span className="font-semibold text-gray-800">srcnat</span> dengan aksi <span className="font-semibold text-gray-800">masquerade</span> untuk mengizinkan jaringan lokal mengakses internet.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="chain" className="block text-sm font-medium text-gray-700 mb-1">Chain</label>
                            <select
                                id="chain"
                                name="chain"
                                value={config.chain}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="srcnat">srcnat</option>
                                <option value="dstnat">dstnat</option>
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
                                <option value="masquerade">masquerade</option>
                                <option value="accept">accept</option>
                                <option value="dst-nat">dst-nat</option>
                                <option value="netmap">netmap</option>
                                <option value="redirect">redirect</option>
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
                                placeholder="Jaringan lokal, cth: 192.168.88.0/24"
                            />
                        </div>
                        <div>
                            <label htmlFor="outInterface" className="block text-sm font-medium text-gray-700 mb-1">Out. Interface</label>
                            <input
                                type="text"
                                id="outInterface"
                                name="outInterface"
                                value={config.outInterface}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Interface ke internet, cth: ether1"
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
