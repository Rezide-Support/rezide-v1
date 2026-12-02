"use client";

function SaveContactButton({ member }: { member: { name: string } }) {
  const saveContact = () => {
    const contactData = {
      "Viraj Bhatia": { fname: "Viraj", lname: "Bhatia", mobile_no: "+919967719220", email: "viraj@rezide.in" },
      "Rukmani Chalsey": { fname: "Rukmani", lname: "Chalsey", mobile_no: "+918169552370", email: "rukmani@rezide.in" },
      "Krishnan Iyer": { fname: "Krishnan", lname: "Iyer", mobile_no: "+919930632910", email: "krishnan@rezide.in" },
    } as const;

    const contactInfo = contactData[member.name as keyof typeof contactData];
    if (!contactInfo) {
      alert("Contact information not available");
      return;
    }

    const fullName = `${contactInfo.fname} ${contactInfo.lname}`;
    const slug = member.name.toLowerCase().replace(/ /g, "-");

    // vCard 3.0 + two TEL entries (CELL and HOME/VOICE) + CRLF line endings
    const vCardData =
      [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:${contactInfo.lname};${contactInfo.fname};;;`,
        `FN:${fullName}`,
        `TEL;TYPE=CELL,VOICE:${contactInfo.mobile_no}`,
        `TEL;TYPE=HOME,VOICE:${contactInfo.mobile_no}`, // shows under "Phone" in many clients
        `EMAIL;TYPE=INTERNET:${contactInfo.email}`,
        `URL:https://rezide.in/team/${slug}`,
        "END:VCARD",
      ].join("\r\n");

    const blob = new Blob([vCardData], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fullName.replace(/ /g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={saveContact}
      className="lg:hidden w-fit flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg transition-colors duration-200 mt-4 mb-4"
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
      Save Contact
    </button>
  );
}

export default SaveContactButton;
