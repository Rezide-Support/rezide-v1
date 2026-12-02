import Link from "next/link";
import { teamMembers } from "@/data/teamData";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team - Rezide Solutions",
  description: "Meet the talented team behind Rezide Solutions - driving innovation in real estate technology.",
};

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the passionate professionals driving innovation in real estate technology
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Link 
              key={member.slug} 
              href={`/team/${member.slug}`}
              className="group block"
            >
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <div className="text-gray-600 mb-4">{member.about}</div>
                  <div className="text-blue-600 font-semibold group-hover:text-blue-800 transition-colors">
                    Learn More →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}