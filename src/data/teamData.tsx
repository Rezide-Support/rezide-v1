import { ReactNode } from "react";

export interface TeamMember {
  slug: string;
  name: string;
  image: string;
  linkedin?: string;
  role: string;
  about: ReactNode;
  description: ReactNode;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "viraj-bhatia",
    name: "Viraj Bhatia",
    image: "/about/Viraj Shirt.jpg",
    linkedin: "https://www.linkedin.com/in/viraj-bhatia/",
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
  {
    slug: "rukmani-chalsey",
    name: "Rukmani Chalsey",
    image: "/about/Rukmani.jpg",
    linkedin: "https://in.linkedin.com/in/rukmani-chalsey?trk=org-employees",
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
  {
    slug: "krishnan-iyer",
    name: "Krishnan Iyer",
    image: "/about/Krishnan.jpg",
    linkedin: "",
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
//   {
//     slug: "shirish-godbole",
//     name: "Shirish Godbole",
//     image: "/about/Shirish.jpg",
//     linkedin: "",
//     role: "Mentor & Angel Investor",
//     about: (
//       <>
//         <span className="font-semibold text-black">Mentor</span> and{" "}
//         <span className="font-semibold text-black">Angel Investor</span> |{" "}
//         <span className="font-semibold text-black">Real Estate</span> and{" "}
//         <span className="font-semibold text-black">FinTech</span>.
//       </>
//     ),
//     description: (
//       <>
//         <p className="mb-4">
//           With over <span className="font-semibold text-black">three decades</span> of experience 
//           in the real estate sector across the US, UK, and India, I&apos;ve had the privilege of 
//           working with industry giants like Morgan Stanley and Goldman Sachs.
//         </p>
//         <p className="mb-4">
//           Presently, serving as a{" "}
//           <span className="font-semibold text-black">senior advisor</span> at Morgan Stanley, 
//           where I actively contribute to identifying and pursuing new investment opportunities.
//         </p>
//         <p className="mb-4">
//           Beyond my corporate role, I&apos;m passionate about nurturing innovation in the{" "}
//           <span className="font-semibold text-black">PropTech</span> and{" "}
//           <span className="font-semibold text-black">FinTech</span> sectors, with active 
//           investment in startups that demonstrate the potential to revolutionize the industry 
//           through technology.
//         </p>
//         <p>
//           My mission is to provide{" "}
//           <span className="font-semibold text-black">strategic guidance</span> and{" "}
//           <span className="font-semibold text-black">financial support</span> to these ventures, 
//           helping them navigate the journey from ideation to market validation and beyond.
//         </p>
//       </>
//     ),
//   },
];

// Helper function to get a team member by slug
export const getTeamMemberBySlug = (slug: string): TeamMember | undefined => {
  return teamMembers.find(member => member.slug === slug);
};

// Helper function to get all team member slugs
export const getAllTeamMemberSlugs = (): string[] => {
  return teamMembers.map(member => member.slug);
};

// Helper function to get team members by role
export const getTeamMembersByRole = (role: string): TeamMember[] => {
  return teamMembers.filter(member => member.role === role);
};