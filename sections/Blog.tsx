"use client"
import { motion } from "framer-motion";
import blogData from "@/content/blog.json";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

export default function Blog() {
  return (
    <section id="blog" className="py-24 relative bg-surface/5 border-t border-surface">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Blog
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogData.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-xl bg-surface/20 border border-surface group hover:-translate-y-1 hover:bg-surface/30 transition-all cursor-pointer flex flex-col h-full"
            >
              <div className="flex items-center gap-4 text-xs font-mono text-muted mb-4">
                <span>{post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {post.readTime}</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-subtle mb-8 flex-1">
                {post.description}
              </p>
              
              <Link href={`#blog-${post.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary group-hover:gap-3 transition-all mt-auto w-fit">
                Read Article <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
