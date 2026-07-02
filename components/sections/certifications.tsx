"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Calendar, FileText, ChevronDown } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeInUp, defaultTransition } from "@/lib/animations";

const INITIAL_VISIBLE = 8;

function encodeCertificatePath(path: string) {
  const parts = path.split("/").filter(Boolean);
  return `/${parts.map(encodeURIComponent).join("/")}`;
}

function CertificatePreview({
  title,
  file,
}: {
  title: string;
  file: string;
}) {
  const encoded = encodeCertificatePath(file);
  const isPdf = file.toLowerCase().endsWith(".pdf");

  return (
    <a
      href={encoded}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block aspect-[4/3] overflow-hidden border-b border-foreground/10 bg-white"
    >
      {isPdf ? (
        <iframe
          src={`${encoded}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          title={title}
          className="pointer-events-none h-full w-full scale-[1.02] bg-white"
        />
      ) : (
        <Image
          src={encoded}
          alt={title}
          fill
          className="object-contain object-center p-3"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
}

export function CertificationsSection() {
  const [showAll, setShowAll] = useState(false);
  const hasMore = certifications.length > INITIAL_VISIBLE;
  const visibleCerts = showAll
    ? certifications
    : certifications.slice(0, INITIAL_VISIBLE);

  return (
    <SectionWrapper id="certifications" className="bg-surface/50">
      <SectionHeader
        label="Certifications"
        title="Professional Credentials"
        description="Industry-recognized certifications validating my expertise"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert) => (
            <motion.div
              key={cert.id}
              layout
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.95 }}
              transition={defaultTransition}
              className="group relative overflow-hidden rounded-2xl border border-foreground/10 bg-surface/90 backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
            >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100" />

            {cert.certificateFile ? (
              <CertificatePreview
                title={cert.title}
                file={cert.certificateFile}
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center border-b border-foreground/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
                <Award className="h-12 w-12 text-cyan-400/40" />
              </div>
            )}

            <div className="relative p-5">
              <h3 className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-cyan-400">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs text-purple-400">{cert.issuer}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1 text-xs text-foreground/40">
                  <Calendar className="h-3 w-3" />
                  {cert.date}
                </span>
                <div className="flex items-center gap-3">
                  {cert.certificateFile && (
                    <a
                      href={encodeCertificatePath(cert.certificateFile)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-cyan-400 opacity-80 transition-opacity hover:opacity-100"
                    >
                      <FileText className="h-3 w-3" />
                      {cert.certificateFile.toLowerCase().endsWith(".pdf")
                        ? "PDF"
                        : "View"}
                    </a>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-cyan-400 opacity-80 transition-opacity hover:opacity-100"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {cert.credentialId && (
                <p className="mt-2 text-[10px] text-foreground/30">
                  ID: {cert.credentialId}
                </p>
              )}
            </div>
          </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll((prev) => !prev)}
            className="gap-2"
          >
            {showAll ? "View Less" : "View More"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
            />
          </Button>
        </motion.div>
      )}
    </SectionWrapper>
  );
}
