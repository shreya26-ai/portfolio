import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, Check, Copy } from "lucide-react";

export const ContactSection = () => {
    const [copied, setCopied] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("shreyabm26@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormSubmitted(true);
        setTimeout(() => {
            setFormSubmitted(false);
            e.target.reset();
        }, 4000);
    };

    return (
        <section id="contact" className="py-20 px-4 relative bg-secondary/15">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-14 space-y-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-md">
                        Direct Inquiries
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Get In <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
                        Open for AI Engineering, Machine Learning, Data Science, and Software Development positions.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {/* Left Column: Information */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="space-y-3">
                            <h3 className="text-2xl font-bold text-foreground">Contact Details</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                I welcome opportunities to discuss AI systems engineering, data science projects, or professional software roles.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Email Card */}
                            <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/80 hover:border-primary/40 transition-colors">
                                <div className="flex items-center space-x-3.5 min-w-0">
                                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Email</h4>
                                        <a 
                                            href="mailto:shreyabm26@gmail.com" 
                                            className="text-sm text-muted-foreground hover:text-primary transition-colors block truncate font-medium"
                                        >
                                            shreyabm26@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <button 
                                    onClick={handleCopyEmail}
                                    className="p-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
                                    title="Copy Email"
                                >
                                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                                </button>
                            </div>

                            {/* Phone Card */}
                            <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-card border border-border/80 hover:border-primary/40 transition-colors">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Phone</h4>
                                    <a 
                                        href="tel:+919481153603" 
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                                    >
                                        +91 9481153603
                                    </a>
                                </div>
                            </div>

                            {/* Location Card */}
                            <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-card border border-border/80 hover:border-primary/40 transition-colors">
                                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider">Location</h4>
                                    <p className="text-sm text-muted-foreground font-medium">
                                        Bengaluru, Karnataka, India
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="pt-2 border-t border-border/60 space-y-3">
                            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">Professional Profiles</h4>
                            <div className="flex items-center space-x-3">
                                <a 
                                    href="https://www.linkedin.com/in/shreya-bm-835538304" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border/80 text-foreground hover:text-primary hover:border-primary transition-all text-xs font-semibold"
                                >
                                    <Linkedin size={16} />
                                    LinkedIn
                                </a>
                                <a 
                                    href="https://github.com/shreyabm" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border/80 text-foreground hover:text-primary hover:border-primary transition-all text-xs font-semibold"
                                >
                                    <Github size={16} />
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7 bg-card p-7 sm:p-8 rounded-2xl border border-border/80 shadow-md">
                        <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>

                        {formSubmitted ? (
                            <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto">
                                    <Check size={24} />
                                </div>
                                <h4 className="text-xl font-bold text-foreground">Message Sent!</h4>
                                <p className="text-sm text-muted-foreground">
                                    Thank you for your message. Shreya will respond promptly.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-foreground/80">
                                            Your Name
                                        </label>
                                        <input 
                                            type="text" 
                                            id="name" 
                                            name="name"  
                                            required 
                                            className="w-full px-4 py-2.5 rounded-xl border border-border/80 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all" 
                                            placeholder="Full Name" 
                                        />       
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-foreground/80">
                                            Your Email
                                        </label>
                                        <input 
                                            type="email" 
                                            id="email" 
                                            name="email"  
                                            required 
                                            className="w-full px-4 py-2.5 rounded-xl border border-border/80 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all" 
                                            placeholder="email@domain.com" 
                                        />       
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-foreground/80">
                                        Subject
                                    </label>
                                    <input 
                                        type="text" 
                                        id="subject" 
                                        name="subject"  
                                        required 
                                        className="w-full px-4 py-2.5 rounded-xl border border-border/80 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all" 
                                        placeholder="Engineering Role / Project Inquiry" 
                                    />       
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-foreground/80">
                                        Message
                                    </label>
                                    <textarea 
                                        id="message" 
                                        name="message"  
                                        rows={4}
                                        required 
                                        className="w-full px-4 py-2.5 rounded-xl border border-border/80 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm resize-none transition-all" 
                                        placeholder="Write your message here..." 
                                    />       
                                </div>

                                <button 
                                    type="submit" 
                                    className="cosmic-button w-full text-sm font-semibold py-3"
                                >
                                    <span>Send Message</span>
                                    <Send size={16} />
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};