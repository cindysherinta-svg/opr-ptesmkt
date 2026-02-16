
import React from 'react';
import { ReportData } from '../types';

interface ReportFormProps {
  data: ReportData;
  onChange: (field: keyof ReportData, value: string) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ReportForm: React.FC<ReportFormProps> = ({ data, onChange, onImageUpload }) => {
  const fields: { id: keyof ReportData; label: string; placeholder: string; type?: string }[] = [
    { id: 'namaProgram', label: 'Nama Program / Aktiviti', placeholder: 'Contoh: Kejohanan Sukan Tahunan 2024' },
    { id: 'anjuran', label: 'Anjuran', placeholder: 'Contoh: Unit Kokurikulum SMK Tamparuli' },
    { id: 'tarikh', label: 'Tarikh', placeholder: '', type: 'date' },
    { id: 'masa', label: 'Masa', placeholder: 'Contoh: 8:00 Pagi - 12:00 Tengah Hari' },
    { id: 'tempat', label: 'Tempat', placeholder: 'Contoh: Padang Sekolah SMK Tamparuli' },
    { id: 'sasaran', label: 'Sasaran', placeholder: 'Contoh: Semua Pelajar Tingkatan 6' },
  ];

  const textAreaFields: { id: keyof ReportData; label: string; placeholder: string }[] = [
    { id: 'objektif', label: 'Objektif', placeholder: 'Senaraikan objektif program...' },
    { id: 'aktiviti', label: 'Aktiviti', placeholder: 'Ringkasan aktiviti yang dijalankan...' },
    { id: 'kekuatan', label: 'Kekuatan', placeholder: 'Apakah faktor kejayaan program ini?' },
    { id: 'kelemahan', label: 'Kekelemahan', placeholder: 'Apakah cabaran atau kekurangan yang dihadapi?' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fields.map(field => (
          <div key={field.id} className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">{field.label}</label>
            <input
              type={field.type || 'text'}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder={field.placeholder}
              value={data[field.id] as string}
              onChange={(e) => onChange(field.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      {textAreaFields.map(field => (
        <div key={field.id} className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">{field.label}</label>
          <textarea
            rows={3}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
            placeholder={field.placeholder}
            value={data[field.id] as string}
            onChange={(e) => onChange(field.id, e.target.value)}
          />
        </div>
      ))}

      <div className="mt-8">
        <label className="text-sm font-medium text-gray-700 block mb-2">
          Gambar Aktiviti (Maksimum 6)
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative">
          <input
            type="file"
            multiple
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={onImageUpload}
          />
          <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
          <p className="text-sm text-gray-500">Klik atau heret gambar ke sini</p>
          <p className="text-xs text-gray-400 mt-1">Hanya 6 gambar pertama akan digunakan</p>
        </div>

        {data.images.length > 0 && (
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
            {data.images.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-md overflow-hidden border border-gray-200">
                <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportForm;
