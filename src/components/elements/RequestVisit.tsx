import React from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionTitle from "@/components/elements/SectionTitle";
import { FormCheckbox, Options } from "@/components/elements/FormElements";
import { Afternoon, Evening, Morning } from "@/data/GetData";
import { cn } from "@/lib/utils";
import { CalendarIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import { toast } from "sonner";

interface RequestVisitProps {
  startTime?: Date;
  endTime?: Date;
  dayType?: string;
  particularDay?: string;
  onSubmit?: (details: { date: Date; slot: string }) => void;
  submitting?: boolean;
}

const RequestVisit = ({startTime,endTime, dayType, particularDay, onSubmit, submitting}:RequestVisitProps) => {
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);
  const [date, setDate] = React.useState<Date | undefined>(new Date());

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

  // Filters
  const mornings = Morning.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: selectedSlot === item._id,
      disabled: isTimeSlotDisabled(item.name)
    };
  });

  const afternoons = Afternoon.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: selectedSlot === item._id,
      disabled: isTimeSlotDisabled(item.name)
    };
  });

  const evenings = Evening.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: selectedSlot === item._id,
      disabled: isTimeSlotDisabled(item.name)
    };
  });

  // For testing purposes
  React.useEffect(() => {
    //console.log('Current dayType:', dayType);
    //console.log('Current particularDay:', particularDay);
    //console.log('Is today disabled?:', isDisabledDate(new Date()));
  }, [dayType, particularDay]);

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
    <div className="px-0 md:px-10">
      <div className="grid grid-cols-1  px-2  md:grid-cols-2 w-full relative top-2">
        {/* input calendar */}
        <div className="flex w-full px-4 justify-center md:hidden">
          <Dialog >
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full pl-3 text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                {date && date > new Date(new Date().setHours(0, 0, 0, 0))  ? (
                  format(date, "PPP")
                ) : (
                  <span>Pick a date</span>
                )}
                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
              </Button>
            </DialogTrigger>
            <DialogContent className="w-auto p-0 rounded" >
              <div className="p-4 bg-white rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDate(new Date())}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Today
                  </Button>
                  
                </div>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(newDate) => setDate(newDate || new Date())}
                  disabled={(date) =>
                    date < new Date(new Date().setHours(0, 0, 0, 0)) || isDisabledDate(date)
                  }
                  initialFocus
                  className="rounded-md border-none"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
        
        <div>
        <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(newDate) => setDate(newDate || new Date())}
                  disabled={(date) =>
                    date < new Date(new Date().setHours(0, 0, 0, 0)) || isDisabledDate(date)
                  }
                  initialFocus
                  className="rounded-md border-none hidden w-full md:block"
                />
        </div>
        <div className="grid justify-center w-full p-3">
          <div>
            <SectionTitle
              title="Pick a time"
              className="text-sm md:text-base"
            />
            <Separator className="my-3 md:my-4" />
            <Tabs
              defaultValue={timeToday > 16 ? "Evening" : timeToday > 12 ? "Afternoon" : "Morning"}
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
              <TabsContent value="Morning" className="">
                <FormCheckbox
                  options={mornings as unknown as Options[]}
                  name="time"
                  checkboxType="radio"
                  checkboxStyle="button"
                  onValueChange={(value) => {
                    setSelectedSlot(value as string);
                  }}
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
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <div className="p-4">
        <Button
          type="button"
          className="w-full"
          disabled={
            submitting ||
            (onSubmit ? !date || !selectedSlot : false)
          }
          onClick={handleScheduleVisit}
        >
          {submitting ? "Scheduling..." : "Schedule visit"}
        </Button>
      </div>
    </div>
  );
};

export default RequestVisit;
