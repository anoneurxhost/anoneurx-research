import { FileText, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

const fadeUp = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } };

const Research = () => (
  <PageTransition>
    <div className="min-h-screen pt-24 pb-16 bg-transparent">
      <div className="container-responsive text-white">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Hero */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center space-y-6">
            <Badge className="bg-white/[0.06] border-white/[0.1] text-white/80 px-4 py-2">
              <BookOpen className="w-4 h-4 mr-2" /> Research & Innovation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Pushing the Boundaries of Technology
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Research in AI, robotics, space exploration, and quantum computing.
            </p>
          </motion.div>

          {/* Publications: list a paper here only with its real authors and a DOI that resolves. */}
          <Card className="max-w-2xl mx-auto bg-white/[0.03] backdrop-blur-2xl border-white/[0.08] text-center">
            <CardContent className="p-8 space-y-4">
              <FileText className="w-6 h-6 text-primary mx-auto" />
              <h2 className="text-xl font-semibold text-white">No published papers yet</h2>
              <p className="text-sm text-gray-400">
                When we publish, each paper will be listed here with its authors and DOI.
              </p>
              <Button variant="outline" asChild className="border-white/20 text-white hover:bg-white/10">
                <Link to="/collaboration">Collaborate with us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </PageTransition>
);

export default Research;
