import { notFound } from "next/navigation";
import SaveContactButton from "./SaveContactButton";

// Team data - you can move this to a separate file
const teamData = {
  "viraj-bhatia": {
    name: "Viraj Bhatia",
    image: "/about/Viraj Shirt.jpg",
    instagram: "",
    youtube: "https://www.youtube.com/@Rezide_in",
    facebook: "",
    linkedin: "https://www.linkedin.com/in/viraj-bhatia/",
    x:"",
    role: "Co-founder",
    about: (
      <>
        <span className="font-semibold text-black">Co-founder</span>, driving{" "}
        <span className="font-semibold text-black">Innovation</span> and{" "}
        <span className="font-semibold text-black">Product Strategy</span>.
      </>
    ),
    description: (
      <>
        <p className="mb-4">
          Over 25 years of experience in building Real estate and Stockbroking business.
        </p>
        <p className="mb-4">
          My learnings in facilitating home buying and renting transactions are that these are{" "}
          <span className="font-semibold text-black">Low frequency, high on emotion</span>,
          requiring <span className="font-semibold text-black">advisory services</span> with
          hyper <span className="font-semibold text-black">local knowledge and</span> on-ground{" "}
          <span className="font-semibold text-black">logistics</span> support. This makes a local{" "}
          <span className="font-semibold text-black">real estate</span> realtor an{" "}
          <span className="font-semibold text-black">irreplaceable transaction</span> facilitator.
        </p>
        <p>
          But much of what the realtor does today can be done more{" "}
          <span className="font-semibold text-black">efficiently</span> with the use of{" "}
          <span className="font-semibold text-black">accurate data</span> and{" "}
          <span className="font-semibold text-black">technology tools</span>, which led me to
          start Rezide Solutions, a technology-driven ecosystem for residential real estate,
          that puts the realtor at the centre of every home transaction.
        </p>
      </>
    ),
  },
  "rukmani-chalsey": {
    name: "Rukmani Chalsey",
    image: "/about/Rukmani.jpg",
    linkedin: "https://in.linkedin.com/in/rukmani-chalsey/",
    instagram: "",
    youtube: "https://www.youtube.com/@Rezide_in",
    facebook: "",
    x:"",
    role: "Co-founder",
    about: (
      <>
        <span className="font-semibold text-black">Co-founder</span>, driving{" "}
        <span className="font-semibold text-black">Sales</span> and{" "}
        <span className="font-semibold text-black">Marketing Strategy</span>.
      </>
    ),
    description: (
      <>
        <p className="mb-4">
          A passionate real estate professional who believes in the power of{" "}
          <span className="font-semibold text-black">AI</span>, and{" "}
          <span className="font-semibold text-black">automation</span> having the potential to
          transform the real estate buying and renting of homes from the present{" "}
          <span className="font-semibold text-black">broken offline</span> to a{" "}
          <span className="font-semibold text-black">seamless online</span> experience for
          homeowners and home seekers, made possible by adoption of an integrated, easy-to-use
          technology platform by the local real estate realtor.
        </p>
        <p>
          With an experience of facilitating over 5000+ sale and rental residential transactions,
          I have gained deep insights into the{" "}
          <span className="font-semibold text-black">ground-level</span> working of the real
          estate broking community, having experienced the challenges and resultant{" "}
          <span className="font-semibold text-black">pain points</span> first hand.
        </p>
      </>
    ),
  },
  "krishnan-iyer": {
    name: "Krishnan Iyer",
    image: "/about/Krishnan.jpg",
    linkedin: "",
    instagram: "https://www.youtube.com/@Rezide_in",
    youtube: "",
    facebook: "",
    x:"",
    role: "Co-founder",
    about: (
      <>
        <span className="font-semibold text-black">Co-founder</span>, driving{" "}
        <span className="font-semibold text-black">Finance</span> and{" "}
        <span className="font-semibold text-black">Operations</span>.
      </>
    ),
    description: (
      <>
        <p className="mb-4">
          Nearly <span className="font-semibold text-black">3 decades</span> of rich experience
          across the field of Information Technology, Accounts, Finance, Audit, Capital Market,
          Taxation & Company Law. A{" "}
          <span className="font-semibold text-black">seasoned operational leader</span> driving
          digital transformation and streamlining complex processes.
        </p>
        <p className="mb-4">
          <span className="font-semibold text-black">Process optimization</span> and{" "}
          <span className="font-semibold text-black">data accuracy</span> is instrumental in
          building of the Rezide ecosystem, and by constantly looking to{" "}
          <span className="font-semibold text-black">simplify operations</span> and{" "}
          <span className="font-semibold text-black">enhance data accuracy</span>, I ensure that
          the platform delivers seamless a user experiences with the most reliable information.
        </p>
        <p>
          Along with <span className="font-semibold text-black">operational excellence</span>,
          my responsibility extends into{" "}
          <span className="font-semibold text-black">financial compliance</span> and{" "}
          <span className="font-semibold text-black">statutory requirements</span>, overseeing
          the company&apos;s accurate financial reporting and maintaining adherence to{" "}
          <span className="font-semibold text-black">regulatory</span> requirements.
        </p>
      </>
    ),
  },
};

// Social Icons Component
function SocialIcons({ member }: { member: typeof teamData[keyof typeof teamData] }) {
  const socialLinks = [
    {
      key: 'linkedin',
      url: member.linkedin,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      key: 'facebook',
      url: member.facebook,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      key: 'x',
      url: member.x,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      key: 'instagram',
      url: member.instagram,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      key: 'youtube',
      url: member.youtube,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  const availableLinks = socialLinks.filter(link => link.url && link.url.trim() !== '');

  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <div className="flex space-x-4">
      {availableLinks.map(({ key, url, icon }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
          aria-label={`Follow on ${key}`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

// Fix for Next.js 15: params is a Promise, so we need to await it
export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  // Await the params promise
  const { slug } = await params;
  const member = teamData[slug as keyof typeof teamData];

  if (!member) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
             
             <div className="justify-items-center">
              <SaveContactButton member={member} />

             </div>
      
      <div className="container mx-auto px-4">
        
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Save Contact Button - Mobile Only */}
            </div>

            {/* Content Section */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{member.name}</h1>
                <div className="text-xl text-gray-600 mb-4">{member.about}</div>
              </div>
              <div>
                <SocialIcons member={member} />
              </div>
              <div className="prose max-w-none text-gray-700">
                {member.description}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate static params
export async function generateStaticParams() {
  return Object.keys(teamData).map((slug) => ({
    slug,
  }));
}

// Generate metadata - also needs to await params
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = teamData[slug as keyof typeof teamData];

  if (!member) {
    return {
      title: "Team Member Not Found",
    };
  }

  return {
    title: `${member.name} - Our Team | Rezide Solutions`,
    description: `Learn more about ${member.name}, ${member.role} at Rezide Solutions.`,
  };
}