"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaBell,
  FaCalendarAlt,
  FaClipboardList,
  FaClock,
  FaDownload,
  FaEye,
  FaFileExcel,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";

const sections = [
  {
    id: "meetings",
    icon: FaClipboardList,
    color: "blue",
    link: "/announcements/meetings",
    count: 5,
    title: "बैठक सूचना",
    description: "नवीनतम बैठक वेळापत्रक आणि कार्यसूची",
  },
  {
    id: "downloads",
    icon: FaDownload,
    color: "purple",
    link: "/announcements/downloads",
    count: 12,
    title: "डाउनलोड / कॅलेंडर",
    description: "महत्त्वाची कागदपत्रे आणि कार्यक्रम कॅलेंडर",
  },
];

const recentAnnouncements = [
  {
    id: 1,
    date: "2025-10-25",
    title: "मासिक ग्रामसभा बैठक",
    type: "meetings",
  },
  {
    id: 2,
    date: "2025-10-23",
    title: "नवीन जलसंवर्धन मार्गदर्शक तत्त्वे",
    type: "circulars",
  },
  {
    id: 3,
    date: "2025-10-20",
    title: "कर भरणा अंतिम दिनांक",
    type: "deadlines",
  },
];

interface Document {
  id: string;
  title: string;
  fileType: string;
  fileSize: string;
  uploadDate: string;
  filePath: string;
}

export default function AnnouncementsPage() {
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/announcements");
        const data = await response.json();

        if (data.success && Array.isArray(data.data)) {
          setDocuments(data.data);
        }
      } catch (error) {
        console.error("Error fetching announcements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  const getFileIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes("pdf")) {
      return <FaFilePdf className="text-red-600" />;
    } else if (lowerType.includes("doc")) {
      return <FaFileWord className="text-blue-600" />;
    } else if (lowerType.includes("xls") || lowerType.includes("excel")) {
      return <FaFileExcel className="text-green-600" />;
    }
    return <FaDownload className="text-gray-600" />;
  };

  // Build viewer URL (Google Docs for Word/Excel)
  const getViewerUrl = (doc: Document) => {
    const fileType = doc.fileType.toLowerCase();
    if (fileType.includes("pdf")) return doc.filePath;
    const fullUrl = doc.filePath.startsWith("http")
      ? doc.filePath
      : `${window.location.origin}${doc.filePath}`;
    return `https://docs.google.com/gview?url=${fullUrl}&embedded=true`;
  };

  // Format date to DD-MM-YYYY
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ------------------ HERO SECTION ------------------ */}
          <div className="bg-[#0A1931] rounded-lg shadow-md text-white px-5 py-2.5 flex items-center justify-start space-x-3 mb-6">
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide">
              परिपत्रक / आदेश
            </h1>
          </div>

          {/* ------------------ DOCUMENTS SECTION ------------------ */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 space-y-4">
              <p className="text-md font-bold opacity-90">
                परिपत्रक, घोषणा आणि डाउनलोड करण्यायोग्य दस्तऐवज एका ठिकाणी.
              </p>

              {loading ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Loading announcements...</p>
                </div>
              ) : documents.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No announcements available.</p>
                </div>
              ) : (
                documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    {/* Container for title + buttons */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                      {/* Title and Category */}
                      <div className="flex items-start sm:items-center space-x-4 flex-1">
                        {getFileIcon(doc.fileType)}
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {doc.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {formatDate(doc.uploadDate)}
                          </p>
                        </div>
                      </div>

                      {/* Buttons container: always side by side */}
                      <div className="flex gap-2 justify-start sm:justify-end">
                        {/* View Button */}
                        <button
                          onClick={() => setSelectedDoc(doc)}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                        >
                          <FaEye />
                          <span>पहा</span>
                        </button>

                        {/* Download Button */}
                        <a
                          href={doc.filePath}
                          download
                          className="flex items-center gap-2 px-4 py-2 bg-[#0A1931] text-white rounded-lg hover:bg-[#FF6600]"
                        >
                          <FaDownload />
                          <span>डाउनलोड</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* ------------------ DOCUMENT VIEWER MODAL ------------------ */}
        {selectedDoc && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-11/12 md:w-3/4 lg:w-1/2 rounded-lg overflow-hidden shadow-xl">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">{selectedDoc.title}</h3>
                <button
                  onClick={() => setSelectedDoc(null)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="p-4">
                <iframe
                  src={getViewerUrl(selectedDoc)}
                  className="w-full h-[70vh]"
                  title={selectedDoc.title}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
