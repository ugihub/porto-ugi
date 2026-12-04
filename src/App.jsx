import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'

// Components
import CustomCursor from './components/CustomCursor'
import Navigation from './components/Navigation'
import ParticleBackground from './components/ParticleBackground'
import ThemeCustomizer from './components/ThemeCustomizer'
import Footer from './components/Footer'
import AIChatbot from './components/AIChatbot'

// Sections
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Playground from './sections/Playground/Playground'
import SkillDetailPage from './sections/Playground/SkillDetailPage'
import Contact from './sections/Contact'

// Hooks & Routing
import { useTheme } from './contexts/ThemeContext'
import { LANGUAGE_STORAGE_KEY } from './features/language/languageSlice'
import { getSeoMetadataForPath } from './features/seo/seoConfig'
import { applySeoToDocument } from './features/seo/seoHead'
import {
    buildSectionPath,
    buildSkillPath,
    parseSectionIdFromPath,
    parseSkillSlugFromPath
} from './features/skills/skillRouter'
import { clearActiveSkill, setActiveSkillSlug } from './features/skills/skillsSlice'

function App() {
    const [isLoading, setIsLoading] = useState(true)
    const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)
    const [currentPath, setCurrentPath] = useState(() => (
        typeof window !== 'undefined' ? window.location.pathname : '/'
    ))
    useTheme()
    const dispatch = useDispatch()
    const activeSkillSlug = useSelector((state) => state.skills.activeSkillSlug)
    const locale = useSelector((state) => state.language.locale)

    useEffect(() => {
        document.documentElement.lang = locale
        try {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, locale)
        } catch {
            // Ignore storage write failures in restricted environments.
        }
    }, [locale])

    useEffect(() => {
        applySeoToDocument(getSeoMetadataForPath(currentPath, locale))
    }, [currentPath, locale])

    useEffect(() => {
        const syncFromLocation = () => {
            const pathname = window.location.pathname
            setCurrentPath(pathname)
            const slug = parseSkillSlugFromPath(pathname)
            if (slug) {
                dispatch(setActiveSkillSlug(slug))
                return
            }

            dispatch(clearActiveSkill())
            const sectionId = parseSectionIdFromPath(pathname)
            if (sectionId) {
                requestAnimationFrame(() => {
                    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
                })
            }
        }

        syncFromLocation()
        window.addEventListener('popstate', syncFromLocation)
        return () => window.removeEventListener('popstate', syncFromLocation)
    }, [dispatch])

    const navigateToSkill = useCallback((slug) => {
        const targetPath = buildSkillPath(slug)
        if (window.location.pathname !== targetPath) {
            window.history.pushState({ skillSlug: slug }, '', targetPath)
        }
        setCurrentPath(targetPath)
        dispatch(setActiveSkillSlug(slug))
        window.scrollTo({ top: 0, behavior: 'auto' })
    }, [dispatch])

    const navigateHome = useCallback((sectionId = 'playground') => {
        const targetPath = buildSectionPath(sectionId)
        if (window.location.pathname !== targetPath) {
            window.history.pushState({ sectionId }, '', targetPath)
        }
        setCurrentPath(targetPath)

        if (activeSkillSlug !== null || parseSkillSlugFromPath(window.location.pathname)) {
            dispatch(clearActiveSkill())
            requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
            })
            return
        }

        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }, [activeSkillSlug, dispatch])

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search)
        const sharedTheme = urlParams.get('theme')

        if (sharedTheme) {
            try {
                const colors = JSON.parse(atob(sharedTheme))
                Object.entries(colors).forEach(([key, value]) => {
                    document.documentElement.style.setProperty(`--color-${key}`, value)
                })
            } catch (error) {
                console.error('Invalid shared theme')
            }
        }
    }, [])

    return (
        <>
            {/* Loading Screen */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        className="loading-screen"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'var(--color-bg)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999,
                            gap: '20px'
                        }}
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(2rem, 6vw, 4rem)',
                                fontWeight: 800,
                                letterSpacing: '-0.04em',
                                textTransform: 'uppercase'
                            }}
                        >
                            UGI<span style={{ color: 'var(--color-primary)' }}>.</span>
                        </motion.h1>
                        <motion.div
                            animate={{ width: ['0%', '100%'] }}
                            transition={{ duration: 1.2, ease: 'easeInOut' }}
                            style={{
                                height: '2px',
                                background: 'var(--color-primary)',
                                width: '100px',
                                maxWidth: '200px'
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Noise Overlay */}
            <div className="noise-overlay" />

            {/* Custom Cursor */}
            <CustomCursor />

            {/* Particle Background */}
            <ParticleBackground />

            {/* Navigation */}
            <Navigation
                isDetailPage={Boolean(activeSkillSlug)}
                onNavigateSection={navigateHome}
                onOpenCustomizer={() => setIsCustomizerOpen(true)}
            />

            {/* Theme Customizer */}
            <ThemeCustomizer
                isOpen={isCustomizerOpen}
                onClose={() => setIsCustomizerOpen(false)}
            />

            {/* Main Content */}
            <main>
                {activeSkillSlug ? (
                    <SkillDetailPage
                        onBack={() => navigateHome('playground')}
                        onSelectSkill={navigateToSkill}
                        slug={activeSkillSlug}
                    />
                ) : (
                    <>
                        <Hero />
                        <About />
                        <Projects />
                        <Playground onOpenSkill={navigateToSkill} />
                        <Contact />
                    </>
                )}
            </main>

            {/* Footer */}
            <Footer onNavigateSection={navigateHome} />

            {/* AI Chatbot */}
            <AIChatbot />
        </>
    )
}

export default App
