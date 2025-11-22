"use client";

import React, { useEffect, useState } from "react";
import { FaUserTie } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import websiteAPI from "@/lib/api";

interface Official {
  id: string;
  name: string;
  position: string;
  mobile?: string;
  image?: string;
}

const Officials = () => {
  const [officials, setOfficials] = useState<Official[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOfficials = async () => {
      try {
        const response = await websiteAPI.getOfficials();
        if (response.success && response.data) {
          // Filter to show only Sarpanch, Upsarpanch, and Grampanchayat Adhikari
          const keyPositions = ["सरपंच", "उपसरपंच", "ग्रामपंचायत अधिकारी"];
          const filteredOfficials = response.data.filter((official: Official) =>
            keyPositions.some((position) =>
              official.position.toLowerCase().includes(position.toLowerCase())
            )
          );
          setOfficials(filteredOfficials.slice(0, 3));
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
    <section className="mb-10 mt-4">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#0A1931] rounded-t-lg shadow-md text-white px-5 py-2.5 flex items-center justify-start space-x-3">
          <FaUserTie className="text-lg sm:text-xl md:text-2xl" />
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide">
            प्रतिनिधी
          </h2>
        </div>

        {/* Officials Grid */}
        <div className="p-5 sm:p-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#0A1931]"></div>
              <p className="mt-2 text-gray-600">लोड होत आहे...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {officials.map((official) => (
                <div
                  key={official.id}
                  className="text-center group hover:shadow-lg transition-shadow duration-200 p-4 rounded-lg border border-gray-100 bg-gray-50"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-3 rounded-full border-[3px] border-[#0A1931] p-[3px]">
                    <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                      {official.image ? (
                        <Image
                          src={official.image}
                          alt={official.name}
                          width={128}
                          height={128}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <FaUserTie className="text-4xl text-gray-300" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-semibold text-xs sm:text-sm md:text-base text-[#0A1931] mb-1 leading-tight">
                    {official.name}
                  </h3>

                  {official.mobile && (
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {official.mobile}
                    </p>
                  )}

                  <p className="text-[#ff9933] font-medium text-xs sm:text-sm mt-1">
                    {official.position}
                  </p>
                </div>
              ))}

              {/* Link Card - Show all members */}
              <div className="text-center hover:shadow-lg transition-shadow duration-200 p-4 sm:p-6 rounded-lg border border-gray-100 bg-gray-50">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-3 rounded-full border-[3px] border-[#0A1931] flex items-center justify-center">
                  <FaUserTie className="text-3xl sm:text-4xl text-gray-300" />
                </div>
                <p className="text-[#0A1931] font-semibold text-xs sm:text-sm mb-2">
                  सर्व सदस्य पाहण्यासाठी क्लिक करा
                </p>
                <Link
                  href="/about/administration"
                  className="inline-block bg-[#0A1931] hover:bg-[#142b4a] text-white font-medium text-xs sm:text-sm px-5 py-2 rounded-lg transition-colors duration-200"
                >
                  सर्व सदस्य
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Officials;
