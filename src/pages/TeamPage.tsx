import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { teamByYear, TEAM_YEARS, DEFAULT_TEAM_YEAR } from "@/data/team";
import MemberCard from "@/components/MemberCard";
import { ArrowLeft, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import YearSelector from "@/components/YearSelector";

export default function TeamPage() {
    const [selectedYear, setSelectedYear] = useState<string>(DEFAULT_TEAM_YEAR);
    const members = teamByYear[selectedYear] || [];

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    return (
        <div className="min-h-screen bg-ieee-navy">
            <Navbar />
            <main className="pt-24 bg-ieee-navy min-h-screen">
                <section className="py-10 md:py-16">
                    <div className="container px-4 mx-auto">
                        <div className="mb-8">
                            <Link to="/#team" className="inline-flex items-center text-ieee-gold hover:text-white transition-colors">
                                <ArrowLeft className="w-5 h-5 mr-2" />
                                Back to Home
                            </Link>
                        </div>
                        <div className="text-center mb-16">
                            <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
                                Our <span className="text-ieee-gold">Full Team</span>
                            </h1>
                            <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-6">
                                Meet all the dedicated students leading the IEEE Student Branch EMSI Marrakech.
                            </p>
                            <div className="flex justify-center mt-6">
                                <YearSelector
                                    years={TEAM_YEARS}
                                    currentYear={selectedYear}
                                    onYearChange={setSelectedYear}
                                />
                            </div>
                        </div>

                        {members.length > 0 ? (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedYear}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.3 }}
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8"
                                >
                                    {members.map((member, index) => (
                                        <motion.div
                                            key={`${selectedYear}-${member.name}-${index}`}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.4, delay: index * 0.03 }}
                                        >
                                            <MemberCard member={member} />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        ) : (
                            <div className="text-center py-16 px-4 bg-ieee-navy-light/40 border border-white/5 rounded-3xl max-w-lg mx-auto">
                                <Users className="w-12 h-12 text-ieee-gold/40 mx-auto mb-3" />
                                <h3 className="text-lg font-bold text-white mb-2">No team members listed for {selectedYear}</h3>
                                <p className="text-gray-400 text-sm">
                                    Team records for this mandate year are currently being updated.
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
