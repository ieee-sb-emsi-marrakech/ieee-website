import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import type { teamByYear } from "@/data/team";

type Member = (typeof teamByYear)[keyof typeof teamByYear][number];

const linkClass = "w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all border border-white/5";

export default function MemberCard({ member }: { member: Member }) {
    const { gmail, linkedin, github, instagram } = member.links;
    const socials = [
        { label: "LinkedIn", href: linkedin, Icon: Linkedin, color: "hover:bg-ieee-blue/20 hover:border-ieee-blue/40" },
        { label: "GitHub", href: github, Icon: Github, color: "hover:bg-white/10 hover:border-white/20" },
        { label: "Instagram", href: instagram, Icon: Instagram, color: "hover:bg-pink-500/20 hover:border-pink-500/40" },
    ];

    return (
        <Card className="overflow-hidden bg-ieee-navy-light shadow-soft group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold-glow rounded-3xl h-full border border-white/5 hover:border-ieee-gold/30">
            <CardContent className="p-0 h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden bg-ieee-navy">
                    <div className="absolute inset-0 flex items-center justify-center text-ieee-gold/10 font-black text-6xl select-none">
                        {member.name.charAt(0)}
                    </div>
                    <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="absolute inset-0 object-cover w-full h-full transition-all duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ieee-navy-light via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6 text-center flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-white mb-1.5 leading-snug transition-colors group-hover:text-ieee-gold">{member.name}</h3>
                    <p className="text-xs font-semibold text-ieee-gold/80 mb-6 uppercase tracking-wider leading-relaxed">{member.role}</p>

                    {/* mt-auto keeps the icons on one line across a row, however long the names are */}
                    <div className="flex justify-center gap-3 mt-auto">
                        {gmail && (
                            <a href={`mailto:${gmail}`} aria-label={`Email ${member.name}`} className={`${linkClass} hover:bg-red-500/20 hover:border-red-500/40`}>
                                <Mail className="w-5 h-5" />
                            </a>
                        )}
                        {socials.map(({ label, href, Icon, color }) => href && href !== "#" && (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on ${label}`} className={`${linkClass} ${color}`}>
                                <Icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
