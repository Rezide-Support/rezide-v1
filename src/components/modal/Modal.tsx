import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"


interface ModalProps {
  trigger?: React.ReactNode;
  title: React.ReactNode;
  description?: string;
  content: React.ReactNode;
  openModal?: boolean;
  setOpenModal?: (open: boolean) => void;
}

export function Modal({ trigger, title, description, content, openModal, setOpenModal }: ModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);

  useEffect(() => {
    if (openModal !== undefined) {
      setInternalOpen(openModal);
    }
  }, [openModal]);

  const handleOpenChange = (open: boolean) => {
    if (setOpenModal) {
      setOpenModal(open);
    }
    setInternalOpen(open);
  };

  return (
    <Dialog open={internalOpen} onOpenChange={handleOpenChange} >
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="w-96 sm:w-full " >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
      {/* <ScrollArea className='max-h-[30rem] max-w-[40rem]'> */}
        {content}
      {/* </ScrollArea> */}
      </DialogContent>
    </Dialog>
  )
}

