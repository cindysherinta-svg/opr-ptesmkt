
import React from 'react';
import { ReportData } from '../types';

interface ReportTemplateProps {
  data: ReportData;
  logoUrl: string;
}

const ReportTemplate: React.FC<ReportTemplateProps> = ({ data, logoUrl }) => {
  // Ensure we have 6 slots for images to maintain the 3x2 grid even if some are missing
  const displayImages = [...data.images, ...Array(6 - data.images.length).fill(null)].slice(0, 6);

  return (
    <div className="report-page shadow-none border-none">
      {/* PDF Header */}
      <div className="flex items-center justify-between border-b-4 border-gray-800 pb-4 mb-6">
        <div className="flex items-center">
          <img 
            src={logoUrl} 
            alt="Logo" 
            className="h-24 w-auto mr-6" 
            crossOrigin="anonymous"
          />
          <div>
            <h1 className="text-xl font-bold uppercase leading-tight">Sekolah Menengah Kebangsaan Tamparuli</h1>
            <p className="text-sm font-semibold italic text-gray-700">"Tamparuli Cemerlang, Sekolah Gemilang"</p>
            <h2 className="text-lg font-bold mt-2 border-t border-gray-400 pt-1">LAPORAN OPR PTE (ONE PAGE REPORT)</h2>
          </div>
        </div>
      </div>

      {/* Main Table Content */}
      <table className="table-bordered">
        <tbody>
          <tr>
            <th>NAMA PROGRAM / AKTIVITI</th>
            <td className="font-bold">{data.namaProgram || '-'}</td>
          </tr>
          <tr>
            <th>ANJURAN</th>
            <td>{data.anjuran || '-'}</td>
          </tr>
          <tr>
            <th>TARIKH / MASA</th>
            <td>{data.tarikh || '-'} / {data.masa || '-'}</td>
          </tr>
          <tr>
            <th>TEMPAT</th>
            <td>{data.tempat || '-'}</td>
          </tr>
          <tr>
            <th>SASARAN</th>
            <td>{data.sasaran || '-'}</td>
          </tr>
          <tr>
            <th>OBJEKTIF</th>
            <td>
              <div className="whitespace-pre-line">{data.objektif || '-'}</div>
            </td>
          </tr>
          <tr>
            <th>RINGKASAN AKTIVITI</th>
            <td>
              <div className="whitespace-pre-line">{data.aktiviti || '-'}</div>
            </td>
          </tr>
          <tr>
            <th>KEKUATAN</th>
            <td>
              <div className="whitespace-pre-line">{data.kekuatan || '-'}</div>
            </td>
          </tr>
          <tr>
            <th>KELEMAHAN / PENAMBAHBAIKAN</th>
            <td>
              <div className="whitespace-pre-line">{data.kelemahan || '-'}</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Image Section Header */}
      <div className="mt-8 mb-2 border-b border-gray-300">
        <h3 className="font-bold uppercase text-sm">Lampiran Gambar Aktiviti</h3>
      </div>

      {/* 3x2 Image Grid */}
      <div className="grid grid-cols-3 gap-2">
        {displayImages.map((img, idx) => (
          <div key={idx} className="border border-gray-400 bg-gray-50 aspect-[4/3] flex items-center justify-center overflow-hidden">
            {img ? (
              <img src={img} alt={`Gambar ${idx + 1}`} className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-300 text-xs italic">Tiada Gambar</span>
            )}
          </div>
        ))}
      </div>

      {/* Footer / Signatures */}
      <div className="mt-12 flex justify-between">
        <div className="text-center w-1/3">
          <p className="text-sm mb-12">Disediakan oleh:</p>
          <div className="border-b border-black w-full mb-1"></div>
          <p className="text-xs font-bold uppercase">(...................................................)</p>
          <p className="text-xs">Penyelaras Program</p>
        </div>
        
        <div className="text-center w-1/3">
          <p className="text-sm mb-12">Disahkan oleh:</p>
          <div className="border-b border-black w-full mb-1"></div>
          <p className="text-xs font-bold uppercase">(...................................................)</p>
          <p className="text-xs">Pengetua / Penolong Kanan</p>
        </div>
      </div>
      
      <div className="mt-auto pt-8 text-center text-[8pt] text-gray-500 italic">
        Dokumen ini dijana secara digital melalui Sistem Pelaporan OPR SMK Tamparuli
      </div>
    </div>
  );
};

export default ReportTemplate;
