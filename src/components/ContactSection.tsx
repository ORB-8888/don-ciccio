import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Copy, Check, QrCode, Envelope } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { QRCodeSVG } from 'qrcode.react'

interface ContactSectionProps {
  language: 'it' | 'en'
}

const content = {
  it: {
    title: 'Collaboriamo',
    emailLabel: 'Email per richieste business',
    copied: 'Email copiata!',
    copyEmail: 'Clicca per copiare',
    qrLabel: 'Scansiona per visitare',
    qrDescription: 'Usa la fotocamera del tuo telefono'
  },
  en: {
    title: "Let's Work",
    emailLabel: 'Business inquiries email',
    copied: 'Email copied!',
    copyEmail: 'Click to copy',
    qrLabel: 'Scan to visit',
    qrDescription: 'Use your phone camera'
  }
}

export function ContactSection({ language }: ContactSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [copied, setCopied] = useState(false)
  const text = content[language]
  const email = 'ddonciccio@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast.success(text.copied)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy')
    }
  }

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-8 md:px-16 py-32">
      <div className="max-w-6xl w-full">
        <motion.h2
          className="font-display text-5xl md:text-7xl text-center mb-20 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {text.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="glassmorphic p-10 rounded-lg space-y-6 relative overflow-hidden group"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Envelope size={32} weight="fill" className="text-primary" />
                <h3 className="font-display text-2xl">{text.emailLabel}</h3>
              </div>

              <motion.button
                onClick={copyEmail}
                className="w-full glassmorphic p-6 rounded-lg border-2 border-primary/30 hover:border-primary transition-colors relative group/btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg md:text-xl font-medium text-foreground/90 break-all">
                    {email}
                  </span>
                  <motion.div
                    animate={{ rotate: copied ? 360 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {copied ? (
                      <Check size={24} weight="bold" className="text-primary" />
                    ) : (
                      <Copy size={24} className="text-primary group-hover/btn:scale-110 transition-transform" />
                    )}
                  </motion.div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-left">
                  {text.copyEmail}
                </p>
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="glassmorphic p-10 rounded-lg space-y-6 relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <QrCode size={32} weight="fill" className="text-accent" />
                <h3 className="font-display text-2xl">{text.qrLabel}</h3>
              </div>

              <div className="bg-background/50 p-8 rounded-lg flex flex-col items-center justify-center space-y-4">
                <motion.div
                  className="bg-foreground p-4 rounded-lg"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <QRCodeSVG
                    value={window.location.href}
                    size={200}
                    level="H"
                    includeMargin={true}
                    className="w-full h-auto"
                  />
                </motion.div>
                <p className="text-sm text-muted-foreground text-center">
                  {text.qrDescription}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">
            Don Ciccio © 2024
          </p>
          <p className="text-xs text-muted-foreground/60">
            Palermo, Italia
          </p>
        </motion.div>
      </div>
    </section>
  )
}
