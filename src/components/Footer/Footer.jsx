import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaHeart, FaInstagram } from 'react-icons/fa'
import { HiArrowUp } from 'react-icons/hi'
import { buildSectionPath, shouldHandleClientNavigation } from '../../features/skills/skillRouter.js'
import { useI18n } from '../../features/language/useI18n.js'
import './Footer.css'

const Footer = ({ onNavigateSection }) => {
    const currentYear = new Date().getFullYear()
    const { t } = useI18n()

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleSectionClick = (event, sectionId) => {
        if (!onNavigateSection || !shouldHandleClientNavigation(event)) return
        event.preventDefault()
        onNavigateSection(sectionId)
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>UGI SUGIMAN R</h3>
                        <p>{t('footer.tagline')}</p>
                    </div>

                    <div className="footer-links">
                        <a href={buildSectionPath('hero')} onClick={(e) => handleSectionClick(e, 'hero')}>{t('footer.home')}</a>
                        <a href={buildSectionPath('about')} onClick={(e) => handleSectionClick(e, 'about')}>{t('footer.about')}</a>
                        <a href={buildSectionPath('projects')} onClick={(e) => handleSectionClick(e, 'projects')}>{t('footer.projects')}</a>
                        <a href={buildSectionPath('playground')} onClick={(e) => handleSectionClick(e, 'playground')}>{t('nav.skills')}</a>
                        <a href={buildSectionPath('contact')} onClick={(e) => handleSectionClick(e, 'contact')}>{t('footer.contact')}</a>
                    </div>

                    <div className="footer-socials">
                        <motion.a
                            href="https://github.com/ugihub"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                        >
                            <FaGithub />
                        </motion.a>
                        <motion.a
                            href="https://www.linkedin.com/in/ugisugimanr"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                        >
                            <FaLinkedin />
                        </motion.a>
                        <motion.a
                            href="https://www.instagram.com/ugisr_/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                        >
                            <FaInstagram />
                        </motion.a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="mono">
                        {t('footer.rights', { year: currentYear })}
                    </p>
                    <p className="made-with">
                        {t('footer.madeWithPrefix')} <FaHeart className="heart" /> {t('footer.madeWithSuffix')}
                    </p>
                </div>
            </div>

            {/* Floating Back to Top Button */}
            <motion.button
                className="back-to-top"
                onClick={scrollToTop}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                data-magnetic
            >
                <HiArrowUp />
            </motion.button>
        </footer>
    )
}

export default Footer
