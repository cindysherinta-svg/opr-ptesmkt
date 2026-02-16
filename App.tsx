
import React, { useState, useRef } from 'react';
import { ReportData, INITIAL_DATA } from './types';
import ReportForm from './components/ReportForm';
import ReportTemplate from './components/ReportTemplate';

// SMK Tamparuli Logo ID from the provided link
// Direct link reconstruction for Google Drive images
const LOGO_URL = "https://lh3.googleusercontent.com/d/1GW1fQoUcVKU3eZMjKn1o49lGsqmeGdY3";

const App: React.FC = () => {
  const [data, setData] = useState<ReportData>(INITIAL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (field: keyof ReportData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Fix: Explicitly type fileList as File[] to ensure 'file' is recognized as a Blob for readAsDataURL
    const fileList: File[] = Array.from(files).slice(0, 6); 
    const promises = fileList.map((file: File) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(base64Images => {
      setData(prev => ({ ...prev, images: base64Images }));
    });
  };

  const generatePDF = async () => {
    if (!reportRef.current) return;
    setIsGenerating(true);

    const element = reportRef.current;
    const opt = {
      margin: 0,
      filename: `Laporan_OPR_${data.namaProgram || 'Program'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-ignore - html2pdf is loaded via script tag
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Terdapat ralat semasa menjana PDF. Sila cuba lagi.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header Section */}
      <header className="bg-white shadow-sm border-b no-print">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center space-x-4">
          <img 
            src={LOGO_URL} 
            alt="Logo SMK Tamparuli" 
            className="h-20 w-auto object-contain"
            onError={(e) => {
               (e.target as HTMLImageElement).src = 'https://picsum.photos/200/200?text=LOGO';
            }}
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              LAPORAN OPR PTE SMK TAMPARULI
            </h1>
            <p className="text-gray-500 text-sm">Sistem Penjanaan Laporan Aktiviti Sekolah</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8 no-print">
          <h2 className="text-xl font-semibold mb-6 text-blue-800 border-b pb-2">Maklumat Laporan</h2>
          
          <ReportForm 
            data={data} 
            onChange={handleInputChange} 
            onImageUpload={handleImageUpload} 
          />

          <div className="mt-10 flex justify-center">
            <button
              onClick={generatePDF}
              disabled={isGenerating}
              className={`
                px-8 py-4 rounded-lg font-bold text-white shadow-lg transition-all
                ${isGenerating 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 active:transform active:scale-95'
                }
              `}
            >
              {isGenerating ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Menjana PDF...
                </span>
              ) : 'JANA PDF'}
            </button>
          </div>
        </div>

        {/* Hidden Preview / PDF Template */}
        <div className="fixed left-[-9999px] top-0">
          <div ref={reportRef}>
             <ReportTemplate data={data} logoUrl={LOGO_URL} />
          </div>
        </div>
      </main>
      
      <footer className="mt-12 text-center text-gray-400 text-xs no-print">
        &copy; {new Date().getFullYear()} PTE SMK Tamparuli. Semua Hak Terpelihara.
      </footer>
    </div>
  );
};

export default App;
