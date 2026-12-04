import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaPalette } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { setLocale } from '../../features/language/languageSlice'
import { useI18n } from '../../features/language/useI18n'
import './Navigation.css'

const NAV_LINK_KEYS = [
    { id: 'hero', labelKey: 'nav.home' },
    { id: 'about', labelKey: 'nav.about' },
    { id: 'projects', labelKey: 'nav.projects' },
    { id: 'playground', labelKey: 'nav.skills' },
    { id: 'contact', labelKey: 'nav.contact' }
]

const LanguageSwitcher = ({ locale, label, onSelect, className = '' }) => (
    <div aria-label={label} className={`lang-switcher ${className}`.trim()} role="group">
        {['en', 'id'].map((code) => (
            <button
                aria-pressed={locale === code}
                className={`lang-btn mono ${locale === code ? 'active' : ''}`}
                key={code}
                onClick={() => onSelect(code)}
                type="button"
            >
                {code.toUpperCase()}
            </button>
        ))}
    </div>
)

const Navigation = ({ onOpenCustomizer, onNavigateSection, isDetailPage = false }) => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')
    const dispatch = useDispatch()
    const { locale, t } = useI18n()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
            if (isDetailPage) return

            const sections = NAV_LINK_KEYS.map(link => document.getElementById(link.id))
            const scrollPosition = window.scrollY + window.innerHeight / 3

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i]
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(NAV_LINK_KEYS[i].id)
                    break
                }
            }
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [isDetailPage])

    const effectiveActiveSection = isDetailPage ? 'playground' : activeSection

    const scrollToSection = (id) => {
        if (onNavigateSection) {
            onNavigateSection(id)
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }
        setIsMobileMenuOpen(false)
    }

    const handleChangeLocale = (nextLocale) => {
        dispatch(setLocale(nextLocale))
    }

    return (
        <>
            <motion.nav
                className={`navigation ${isScrolled ? 'scrolled' : ''}`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
            >
                <div className="nav-container">
                    {/* Logo */}
                    <motion.div className="logo" whileHover={{ scale: 1.02 }} data-magnetic>
                        <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
                            <span className="logo-text">UGI<span className="logo-dot">.</span></span>
                        </a>
                    </motion.div>

                    {/* Desktop Nav */}
                    <div className="nav-links-desktop">
                        {NAV_LINK_KEYS.map((link, index) => (
                            <motion.button
                                key={link.id}
                                className={`nav-link ${effectiveActiveSection === link.id ? 'active' : ''}`}
                                onClick={() => scrollToSection(link.id)}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + index * 0.05, duration: 0.5 }}
                            >
                                <span className="link-number mono">0{index + 1}</span>
                                <span className="link-text">{t(link.labelKey)}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="nav-actions">
                        <LanguageSwitcher
                            label={t('nav.langSwitchLabel')}
                            locale={locale}
                            onSelect={handleChangeLocale}
                        />

                        <motion.button
                            className="customize-btn"
                            onClick={onOpenCustomizer}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            data-magnetic
                        >
                            <FaPalette />
                        </motion.button>

                        <motion.a
                            href="https://drive.google.com/file/d/1INKbJIG2jzJzQ4g0rr9rxVm2bw4xi3AX/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="nav-cta mono"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            data-magnetic
                        >
                            {t('nav.resume')}
                        </motion.a>

                        <motion.button
                            className="mobile-menu-btn"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            whileTap={{ scale: 0.9 }}
                        >
                            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.4, ease: [0.7, 0, 0.3, 1] }}
                    >
                        <div className="mobile-menu-content">
                            {NAV_LINK_KEYS.map((link, index) => (
                                <motion.button
                                    key={link.id}
                                    className={`mobile-nav-link ${effectiveActiveSection === link.id ? 'active' : ''}`}
                                    onClick={() => scrollToSection(link.id)}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + index * 0.08 }}
                                >
                                    <span className="link-number mono">0{index + 1}</span>
                                    <span className="link-label">{t(link.labelKey)}</span>
                                </motion.button>
                            ))}

                            <div className="mobile-lang-row">
                                <LanguageSwitcher
                                    className="lang-switcher--mobile"
                                    label={t('nav.langSwitchLabel')}
                                    locale={locale}
                                    onSelect={handleChangeLocale}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navigation
