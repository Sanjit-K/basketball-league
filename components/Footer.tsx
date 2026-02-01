import Link from "next/link";
import { Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 backdrop-blur-md bg-black/30 z-10">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          className="flex justify-center items-center space-x-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            href="https://www.instagram.com/dallas.international.hoopers/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white transition"
          >
            <Instagram className="h-6 w-6" />
          </Link>
        </motion.div>
      </div>
    </footer>
  );
}
