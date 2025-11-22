"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import websiteAPI from "@/lib/api";
import {
  FaUserTie,
  FaUsers,
  FaClipboardList,
  FaBalanceScale,
  FaPhoneAlt,
  FaEnvelope,
  FaUserCircle,
} from "react-icons/fa";

interface Official {
  id: string;
  name: string;
  position: string;
  mobile?: string;
  image?: string;
}

export default function AdministrationPage() {
  const [electedMembers, setElectedMembers] = useState<Official[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOfficials = async () => {
      try {
        const response = await websiteAPI.getOfficials();
        if (response.success && response.data) {
          setElectedMembers(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch officials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOfficials();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="bg-[#0A1931] rounded-lg shadow-md text-white px-5 py-2.5 flex items-center justify-start space-x-3 mb-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide">
            प्रशासन
          </h2>
        </div>

        {/* Introduction */}
        <section className="bg-white rounded-lg shadow-lg p-6 sm:p-8 mb-8">
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4">
            आमची ग्रामपंचायत लोकशाही तत्त्वांवर चालते आणि निवडून आलेले प्रतिनिधी
            गावाच्या विकासासाठी कार्यरत आहेत.
          </p>
        </section>

        {/* Elected Members */}
        <section className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-government-blue mb-6">
            निवडून आलेले प्रतिनिधी
          </h2>
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#0A1931]"></div>
              <p className="mt-2 text-gray-600">लोड होत आहे...</p>
            </div>
          ) : electedMembers.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-lg">
              <p className="text-gray-600">प्रतिनिधी उपलब्ध नाहीत</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white">
              {electedMembers.map((member, index) => (
                <div
                  key={member.id}
                  className="text-center group hover:shadow-lg transition-shadow duration-200 p-4 rounded-lg border border-gray-100 bg-gray-100"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-3 rounded-full border-[3px] border-[#0A1931] p-[3px] mt-5">
                    <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={128}
                          height={128}
                          className="object-cover"
                        />
                      ) : (
                        <FaUserCircle className="text-gray-400 w-20 h-20" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-semibold text-sm sm:text-base text-[#0A1931] mb-1 leading-tight">
                    {member.name}
                  </h3>

                  {member.mobile && (
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {member.mobile}
                    </p>
                  )}

                  <p className="text-[#ff9933] font-medium text-xs sm:text-sm mt-1">
                    {member.position}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
