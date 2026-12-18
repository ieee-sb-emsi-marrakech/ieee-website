import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { teamByYear, DEFAULT_TEAM_YEAR } from "@/data/team";
import MemberCard from "@/components/MemberCard";
import { Github, Linkedin, Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/socials";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Team() {
    const INITIAL_COUNT = 5;
    const members = teamByYear[DEFAULT_TEAM_YEAR] || [];
    const displayedMembers = members.slice(0, INITIAL_COUNT);

    return (
        <section id="team" className="py-24 bg-ieee-navy">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Our <span className="text-ieee-gold">Team</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-400">
                        Meet the dedicated students leading the IEEE Student Branch EMSI Marrakech.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                    {displayedMembers.map((member, index) => (
                        <motion.div
                            key={`${member.name}-${index}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                            <MemberCard member={member} />
                        </motion.div>
                    ))}
                </div>

                {members.length > INITIAL_COUNT && (
                    <motion.div
                        className="flex justify-center mt-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link
                            to="/team"
                            className="group relative inline-flex px-8 py-3 font-bold text-white transition-all duration-300 bg-transparent border-2 border-ieee-gold rounded-full hover:bg-ieee-gold hover:text-ieee-navy overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Show All Members
                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                    →
                                </span>
                            </span>
                            <div className="absolute inset-0 z-0 bg-ieee-gold transition-transform duration-300 translate-y-full group-hover:translate-y-0" />
                        </Link>
                    </motion.div>
                )}

                {/* Club-Level Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-block">
                        <h3 className="text-lg sm:text-2xl font-black text-white mb-6 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center">
                            Connect with <span className="text-ieee-gold">IEEE S.B EMSI Marrakech</span>
                        </h3>
                        <div className="flex justify-center gap-4 sm:gap-6">
                            {[
                                { icon: <Linkedin size={24} />, href: SOCIAL_LINKS.linkedin, color: "hover:bg-ieee-blue/20 hover:text-ieee-blue hover:border-ieee-blue/40", label: "LinkedIn" },
                                { icon: <Instagram size={24} />, href: SOCIAL_LINKS.instagram, color: "hover:bg-pink-500/20 hover:text-pink-500 hover:border-pink-500/40", label: "Instagram" },
                                { icon: <Github size={24} />, href: SOCIAL_LINKS.github, color: "hover:bg-white/10 hover:text-white hover:border-white/30", label: "GitHub" },
                                { icon: <WhatsAppIcon size={28} />, href: SOCIAL_LINKS.whatsapp, color: "hover:bg-green-500/20 hover:text-green-500 hover:border-green-500/40", label: "WhatsApp Community" },
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 border border-white/5 transition-all shadow-soft backdrop-blur-sm ${social.color}`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
