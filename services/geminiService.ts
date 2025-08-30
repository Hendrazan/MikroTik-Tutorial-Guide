


import { GoogleGenAI, Chat } from "@google/genai";
import type { SimpleQueueConfig } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION_TUTORIAL = `
  Anda adalah seorang ahli jaringan MikroTik yang sangat berpengalaman dan pandai mengajar pemula.
  Selalu berikan jawaban dalam format Markdown yang kaya (termasuk judul, daftar, tebal, dan blok kode untuk skrip).
  Gunakan bahasa Indonesia yang profesional, jelas, dan mudah dimengerti.
  Untuk permintaan tutorial awal, struktur penjelasan Anda harus sebagai berikut:
  ### Fungsi Utama
  Jelaskan secara singkat dan jelas apa fungsi utama dari menu ini.
  ### Sub-menu Penting (jika ada)
  Sebutkan dan jelaskan beberapa sub-menu yang paling sering digunakan.
  ### Contoh Penggunaan Umum
  Berikan 1-2 contoh kasus penggunaan yang praktis dan mudah dipahami, sertakan contoh skrip dalam blok kode jika relevan.
  ### Tips Penting
  Berikan beberapa tips atau hal yang perlu diperhatikan saat menggunakan menu ini.
`;

const SYSTEM_INSTRUCTION_SIMULATION = `
  Anda adalah simulator konfigurasi MikroTik yang cerdas dan membantu. Tugas Anda adalah mengevaluasi input konfigurasi dari pengguna, memberikan umpan balik yang konstruktif, dan mengajarkan cara yang benar.
  Selalu berikan jawaban dalam format Markdown.
  Struktur jawaban Anda HARUS sebagai berikut:
  
  ### Evaluasi Konfigurasi
  Analisis input yang diberikan. Beritahu pengguna apakah konfigurasinya valid atau tidak. Jika ada kesalahan (misal: format IP salah, nama kosong), sebutkan dengan jelas dan sopan.
  
  ### Penjelasan Hasil
  Jelaskan apa dampak dari konfigurasi yang dibuat pengguna ini jika diterapkan di router sungguhan. Gunakan bahasa yang mudah dimengerti. Contoh: "Konfigurasi ini akan membuat aturan baru bernama 'limit-user-01' yang menargetkan alamat IP 192.168.1.10. Kecepatan downloadnya akan dibatasi hingga 2 Mbps dan upload hingga 512 Kbps."
  
  ### Skrip Terminal
  Berikan perintah terminal MikroTik yang setara dengan konfigurasi yang dibuat pengguna. Letakkan dalam blok kode (\`\`\`). Pastikan formatnya benar.
`;

// FIX: Export function to be available for import in other modules.
export function createChat(): Chat {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_TUTORIAL,
    },
  });
}

// FIX: Export function to be available for import in other modules.
export async function getInitialTutorial(chat: Chat, topic: string): Promise<string> {
  // FIX: The prompt string was not enclosed in backticks, causing a syntax error.
  const prompt = `Tolong jelaskan tentang menu "${topic}" di MikroTik RouterOS.`;
  try {
    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    // FIX: The error message string was not enclosed in backticks, causing a syntax error.
    console.error(`Error fetching tutorial for ${topic}:`, error);
    throw new Error('Gagal berkomunikasi dengan model AI.');
  }
}

// FIX: Export function to be available for import in other modules.
export async function sendChatMessage(chat: Chat, message: string): Promise<string> {
  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error('Error sending chat message:', error);
    throw new Error('Gagal berkomunikasi dengan model AI.');
  }
}

// FIX: Export function to be available for import in other modules.
export async function evaluateSimulationConfig(simulationName: string, config: object): Promise<string> {
    const configString = JSON.stringify(config, null, 2);
    // FIX: The prompt string was not enclosed in backticks, causing a syntax error.
    const prompt = `
      Tolong evaluasi konfigurasi berikut untuk skenario "${simulationName}":
      \`\`\`json
      ${configString}
      \`\`\`
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION_SIMULATION,
            }
        });
        return response.text;
    } catch (error) {
        // FIX: The error message string was not enclosed in backticks, causing a syntax error.
        console.error(`Error evaluating simulation for ${simulationName}:`, error);
        throw new Error('Gagal berkomunikasi dengan model AI.');
    }
}
