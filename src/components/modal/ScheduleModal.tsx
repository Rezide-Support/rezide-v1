"use client";
import React, { Dispatch, SetStateAction, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "../ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "../ui/scroll-area";
import SectionTitle from "../elements/SectionTitle";
import { FormCheckbox, Options } from "../elements/FormElements";
import { Afternoon, Evening, Morning } from "@/data/GetData";
import { toast } from "sonner";

interface ScheduleModalProps {
  children?: React.ReactNode;
  startTime?:Date;
  endTime?:Date;
  dayType?:string;
  particularDay?:string;
  open?: boolean;
  setOpen?: Dispatch<SetStateAction<boolean>>;
  onSubmit?: (details: { date: Date; slot: string }) => void;
  submitting?: boolean;
}

export function ScheduleModal({ children,startTime,endTime,dayType,particularDay, open, setOpen, onSubmit, submitting }: ScheduleModalProps) {
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);
      const [date, setDate] = useState<Date | undefined>(new Date());
      // console.log(startTime?.getHours(),endTime?.getHours())
      const dateToday = new Date();
      const timeToday = dateToday.getHours();

      React.useEffect(() => {
        if (dayType === "Weekend") {
          const nextSaturday = new Date();
          nextSaturday.setDate(dateToday.getDate() + (6 - dateToday.getDay()));
          setDate(nextSaturday);
        } else if (dayType === "Particular Day" && particularDay) {
          const dayMap: {[key: string]: number} = {
            'Sunday': 0,
            'Monday': 1, 
            'Tuesday': 2,
            'Wednesday': 3,
            'Thursday': 4,
            'Friday': 5,
            'Saturday': 6
          };
          
          const particularDays = particularDay.split(',').map(day => dayMap[day.trim()]);
          const nextDay = new Date();
          
          while (!particularDays.includes(nextDay.getDay())) {
            nextDay.setDate(nextDay.getDate() + 1);
          }
          setDate(nextDay);
        }
      }, [dayType, particularDay]);
    
      const isDisabledDate = (date:Date)=>{
        // Handle Particular Day case
        if(dayType === "Particular Day" && particularDay) {
          const dayMap: {[key: string]: number} = {
            'Sunday': 0,
            'Monday': 1, 
            'Tuesday': 2,
            'Wednesday': 3,
            'Thursday': 4,
            'Friday': 5,
            'Saturday': 6
          };
          
          // Enable only the specified particular days
          const particularDays = particularDay.split(',').map(day => dayMap[day.trim()]);
          return !particularDays.includes(date.getDay());
        }
    
        if(dayType === "Weekend" && (date.getDay() === 0 || date.getDay() === 6)){
          return false;
        }
        if(dayType === "Weekday" && (date.getDay() === 1 || date.getDay() === 2 || date.getDay() === 3 || date.getDay() === 4 || date.getDay() === 5)){
          return false;
        }
        if(dayType==="Everyday"){
          return false;
        }
        return true;
      }
    


      const isTimeSlotDisabled = (timeSlot: string) => {
        if (!date) return true;
        
        const today = new Date();
        const selectedDate = new Date(date);
    
        const [timeStr, period] = timeSlot.split(' ');
        const [hours, minutes] = timeStr.split(':').map(Number);
        const currentHour = today.getHours();
        const currentMinutes = today.getMinutes();
        const startHour = startTime?.getHours() ?? 8;
        const endHour = endTime?.getHours() ?? 18;
        const startMinutes = startTime?.getMinutes() ?? 0;
        const endMinutes = endTime?.getMinutes() ?? 0;
        
        // Convert to 24-hour format
        let slotHour = hours;
        if (period === 'PM' && hours !== 12) {
          slotHour += 12;
        } else if (period === 'AM' && hours === 12) {
          slotHour = 0;
        }
    
        if (selectedDate.toDateString() !== today.toDateString()) {
          // Disable if slot time is outside the start and end hours
          return (slotHour < startHour) || (slotHour > endHour) || 
                 (slotHour === startHour && minutes < startMinutes) || 
                 (slotHour === endHour && minutes > endMinutes);
        }
    
        const lastTimeSlot = Evening[Evening.length - 1].name;
        const [lastTimeStr, lastPeriod] = lastTimeSlot.split(' ');
        const [lastHours, lastMinutes] = lastTimeStr.split(':').map(Number);
        let lastSlotHour = lastHours;
        if (lastPeriod === 'PM' && lastHours !== 12) {
          lastSlotHour += 12;
        }
    
        // If current time is past the last slot, disable all
        if (currentHour > lastSlotHour || (currentHour === lastSlotHour && currentMinutes > lastMinutes)) {
          return true;
        }
        if((slotHour < startHour) || (slotHour > endHour) || 
        (slotHour === startHour && minutes < startMinutes) || 
        (slotHour === endHour && minutes > endMinutes)){
          return true;
        }
        // Disable if slot time is in the past
        return (slotHour < currentHour) || 
               (slotHour === currentHour && minutes <= currentMinutes);
      };
    
  // Map time slots with disabled state
  const mornings = Morning.map((item: Record<string, any>) => ({
    ...item,
    checked: selectedSlot === item._id,
    disabled: isTimeSlotDisabled(item.name)
  }));

  const afternoons = Afternoon.map((item: Record<string, any>) => ({
    ...item,
    checked: selectedSlot === item._id,
    disabled: isTimeSlotDisabled(item.name)
  }));

  const evenings = Evening.map((item: Record<string, any>) => ({
    ...item,
    checked: selectedSlot === item._id,
    disabled: isTimeSlotDisabled(item.name)
  }));

  const handleScheduleVisit = () => {
    if (!onSubmit) {
      return;
    }

    if (!date || !selectedSlot) {
      toast.error("Select a date and time to continue.");
      return;
    }

    void onSubmit({ date, slot: selectedSlot });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children&&(
        <>
      <DialogTrigger asChild>{children}</DialogTrigger>
        </>
      )}
      <DialogContent className="h-[600px] sm:max-w-[750px] md:h-auto">
        <ScrollArea>
          <DialogHeader className=" justify-center sm:text-center">
            <DialogTitle>Schedule a visit</DialogTitle>
            <DialogDescription>
              Select a date and time that works for you
            </DialogDescription>
          </DialogHeader>
          <Separator className="my-3 md:my-4" />
          <div className="grid grid-cols-1 justify-center md:grid-cols-2">
            <div className="grid justify-center">
              <Calendar
                mode="single"
                selected={date}
                initialFocus
                onSelect={(newDate) => setDate(newDate || new Date())}
                disabled={(date) =>
                  date < new Date(new Date().setHours(0, 0, 0, 0)) || isDisabledDate(date)
                }
                className="w-full rounded-none border-none"
              />
            </div>
            <div className="grid justify-center p-3">
              <div>
                <SectionTitle
                  title="Pick a time"
                  className="text-sm md:text-base"
                />
                <Separator className="my-3 md:my-4" />
                <Tabs
                  defaultValue="Afternoon"
                  className="w-full rounded-none border-0 bg-white p-0 shadow-none"
                >
                  <TabsList className="grid w-full grid-cols-3 gap-2 rounded-full border bg-white px-1 shadow-sm">
                    <TabsTrigger
                      value="Morning"
                      className="text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Morning
                    </TabsTrigger>
                    <TabsTrigger
                      value="Afternoon"
                      className="text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Afternoon
                    </TabsTrigger>
                    <TabsTrigger
                      value="Evening"
                      className="text-xs hover:rounded-full hover:bg-[#eee] hover:text-[#000] hover:shadow-md data-[state=active]:rounded-full data-[state=active]:bg-black data-[state=active]:text-white data-[state=active]:shadow-md"
                    >
                      Evening
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="Morning">
                    <FormCheckbox
                      options={mornings as unknown as Options[]}
                      name="time"
                      checkboxType="radio"
                      checkboxStyle="button"
                      onValueChange={(value) => {
                        setSelectedSlot(value as string);
                      }}
                      // disabled={mornings.some(option => option.disabled)}
                    />
                  </TabsContent>
                  <TabsContent value="Afternoon">
                    <FormCheckbox
                      options={afternoons as unknown as Options[]}
                      name="time"
                      checkboxType="radio"
                      checkboxStyle="button"
                      onValueChange={(value) => {
                        setSelectedSlot(value as string);
                      }}
                      // disabled={afternoons.some(option => option.disabled)}
                    />
                  </TabsContent>
                  <TabsContent value="Evening">
                    <FormCheckbox
                      options={evenings as unknown as Options[]}
                      name="time"
                      checkboxType="radio"
                      checkboxStyle="button"
                      onValueChange={(value) => {
                        setSelectedSlot(value as string);
                      }}
                      // disabled={evenings.some(option => option.disabled)}
                    />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              className="w-full"
              onClick={handleScheduleVisit}
              disabled={
                submitting ||
                (onSubmit ? !date || !selectedSlot : false)
              }
            >
              {submitting ? "Scheduling..." : "Schedule visit"}
            </Button>
          </DialogFooter>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
