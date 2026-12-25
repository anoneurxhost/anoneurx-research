import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";

/** List only published work here, with real authors and a working link. */
const Research = () => (
  <PageTransition>
    <div className="min-h-screen pt-24 pb-16 text-white">
      <div className="container-responsive mx-auto max-w-3xl space-y-6 text-center">
        <Badge className="bg-white/[0.06] border-white/[0.1] text-white/80 px-4 py-2">
          <BookOpen className="w-4 h-4 mr-2" /> Research
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Nothing published yet</h1>
        <p className="text-lg text-gray-300">
          We're exploring operating systems, security and AI. When we publish work, it will appear here with its
          authors and a link to every paper.
        </p>
        <Button asChild size="lg"><Link to="/contact">Contact us</Link></Button>
      </div>
    </div>
  </PageTransition>
);

export default Research;
