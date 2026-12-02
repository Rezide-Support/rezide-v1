import { useEffect, useState } from "react";

export function useContacts() {
    const [isContactsAPISupported, setContactsAPISupported] = useState(false);

    useEffect(() => {
        if ("contacts" in navigator && "ContactsManager" in window) {
            setContactsAPISupported(true);
        }
    }, []);

    return { isContactsAPISupported };
}