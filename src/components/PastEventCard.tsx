import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import type { Event } from "@/data/events";

interface PastEventCardProps {
    event: Event;
    onSelect: (event: Event) => void;
}

export default function PastEventCard({ event, onSelect }: PastEventCardProps) {
    return (
        <button type="button" onClick={() => onSelect(event)} className="block w-full h-full text-left rounded-3xl group">
            <Card className="overflow-hidden border border-white/5 bg-ieee-navy shadow-soft rounded-3xl h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-blue-glow group-hover:border-ieee-blue/30">
                <div className="aspect-video bg-ieee-navy-light relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                        <Calendar size={48} className="text-white" />
                    </div>
                    <img
                        src={event.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 object-cover w-full h-full transition-all duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                </div>
                <CardContent className="p-6">
                    <h4 className="font-bold text-white leading-snug line-clamp-2 transition-colors group-hover:text-ieee-blue">{event.title}</h4>
                    <p className="text-xs text-gray-400 mt-2 font-medium">{event.date}</p>
                </CardContent>
            </Card>
        </button>
    );
}
