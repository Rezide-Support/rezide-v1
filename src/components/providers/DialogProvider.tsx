'use client';
import { createContext, FC, useContext, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface DialogOptions {
    title: string;
    description?: string;
    content?: React.ReactNode;
    dialogStyles?: string;
    titleStyles?: string;
}

interface PromiseInfo {
    resolve: (value: boolean | PromiseLike<boolean>) => void;
    reject: (reason?: any) => void;
}

type ShowDialogHandler = (options: DialogOptions) => Promise<boolean>;

const DialogContext = createContext<ShowDialogHandler>(() => {
    throw new Error("Component is not wrapped in DialogProvider");
});

const DialogProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<DialogOptions>({
        title: "",
    });
    const [promiseInfo, setPromiseInfo] = useState<PromiseInfo>();

    const showDialog: ShowDialogHandler = (options) => {
        return new Promise<boolean>((resolve, reject) => {
            setPromiseInfo({ resolve, reject });
            setOpen(true);
            setOptions(options);
        });
    }

    const closeDialog = () => {
        setOpen(false);
        promiseInfo?.resolve(false);
        setPromiseInfo(undefined);
    }

    const confirmDialog = () => {
        setOpen(false);
        promiseInfo?.resolve(true);
        setPromiseInfo(undefined);
    }

    const cancelDialog = () => {
        setOpen(false);
        promiseInfo?.resolve(false);
        setPromiseInfo(undefined);
    }

    return (
        <>
            {open&&<Dialog open={open} onOpenChange={closeDialog}>
                <DialogContent className={cn("max-w-[500px]", options?.dialogStyles)}>
                    <DialogHeader>
                        <DialogTitle className={options.titleStyles}>{options.title}</DialogTitle>
                        <DialogDescription>{options?.description}</DialogDescription>
                    </DialogHeader>
                    {options.content || null}
                </DialogContent>
            </Dialog>}
            <DialogContext.Provider value={showDialog}>
                {children}
            </DialogContext.Provider>
        </>
    )
}

export const useDialog = () => {
    return useContext(DialogContext)
}

export default DialogProvider;