import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, MessageSquare, Send, User } from "lucide-react";
import logo from "@/assets/logo.png";

const categories = ["Toutes", "Mathématiques", "Physique-Chimie", "SVT", "Français", "Anglais", "Philosophie"];

const samplePosts = [
  { id: 1, author: "Amina K.", matiere: "Mathématiques", question: "Comment résoudre une équation du second degré avec discriminant négatif ?", replies: 3, time: "Il y a 2h" },
  { id: 2, author: "Fabrice D.", matiere: "Philosophie", question: "Peut-on être libre et obéir aux lois ?", replies: 5, time: "Il y a 4h" },
  { id: 3, author: "Grâce M.", matiere: "SVT", question: "Quelle est la différence entre mitose et méiose ?", replies: 2, time: "Hier" },
];

const Forum = () => {
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [newQuestion, setNewQuestion] = useState("");

  const filtered = activeCategory === "Toutes" ? samplePosts : samplePosts.filter((p) => p.matiere === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
        <Link to="/dashboard" className="text-primary-foreground/70 hover:text-primary-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <img src={logo} alt="" className="w-7 h-7 rounded-lg" width={28} height={28} />
        <span className="font-heading font-semibold text-primary-foreground">Forum</span>
      </div>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* New question */}
        <div className="bg-card rounded-2xl p-4 shadow-card mb-6 flex gap-3">
          <div className="w-10 h-10 bg-gradient-violet rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1 flex gap-2">
            <Input
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Pose ta question ici..."
              className="flex-1"
            />
            <Button variant="default" size="icon"><Send className="w-4 h-4" /></Button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-3">
          {filtered.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-gradient-emerald rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-foreground">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.time}</p>
                </div>
                <span className="ml-auto bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">{post.matiere}</span>
              </div>
              <p className="text-sm text-foreground">{post.question}</p>
              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{post.replies} réponses</span>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Forum;
