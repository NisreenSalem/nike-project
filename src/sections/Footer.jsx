import { copyrightSign } from "../assets/icons";
import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  return (
    <footer className=' border-t border-white/5'>
      <div className='max-container py-16'>
        
        {/* Main Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8'>
          
          {/* Brand Column */}
          <div className='lg:col-span-2'>
            <a href='/' className='inline-block'>
              <img
                src={footerLogo}
                alt='logo'
                width={140}
                height={46}
                className='brightness-0 invert'
              />
            </a>
            <p className='mt-6 text-sm leading-relaxed font-montserrat text-white/60 max-w-sm'>
              Get shoes ready for the new term at your nearest Nike store. 
              Find Your perfect Size In Store. Get Rewards
            </p>
            
            {/* Social Media */}
            <div className='flex items-center gap-3 mt-8'>
              {socialMedia.map((icon) => (
                <a
                  href='#'
                  key={icon.alt}
                  className='p-2.5 bg-white/5 rounded-lg hover:bg-coral-red 
                           transition-all duration-300 group'
                >
                  <img 
                    src={icon.src} 
                    alt={icon.alt} 
                    width={20} 
                    height={20} 
                    className='opacity-60 group-hover:opacity-100 transition-opacity'
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className='text-sm font-semibold text-white uppercase tracking-wider mb-4'>
                {section.title}
              </h4>
              <ul className='space-y-2.5'>
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.link}
                      className='text-sm text-white/50 hover:text-coral-red 
                               transition-colors duration-200'
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className='mt-16 pt-8 border-t border-white/5 
                       flex flex-col sm:flex-row justify-between items-center gap-4'>
          
          <div className='flex items-center gap-2 text-sm text-white/40'>
            <img src={copyrightSign} alt='copyright' width={16} height={16} />
            <span>Copyright {new Date().getFullYear()}. All rights reserved.</span>
          </div>
          
          <div className='flex items-center gap-6 text-sm'>
            <a href='#' className='text-white/40 hover:text-white transition-colors'>
              Terms
            </a>
            <a href='#' className='text-white/40 hover:text-white transition-colors'>
              Privacy
            </a>
            <a href='#' className='text-white/40 hover:text-white transition-colors'>
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;